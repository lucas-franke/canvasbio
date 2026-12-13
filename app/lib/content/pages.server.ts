import { readFile } from "node:fs/promises";
import path from "node:path";

import { z } from "zod";

import { siteConfig } from "~/lib/config";
import { localize } from "~/lib/i18n/localize";
import { formatPartialDate } from "./format";
import { parseFrontmatter } from "./frontmatter";
import { imprintOverride, obfuscateEmail } from "./imprint.server";
import { renderMarkdown } from "./markdown.server";

const pageMetaSchema = z.object({ title: z.string().min(1), description: z.string().min(1) });

export interface StaticPage {
  title: string;
  description: string;
  html: string;
  /** Locale the page text is in (default locale if this locale has no own version). */
  locale: string;
}

type Operator = typeof siteConfig.operator;

/** The legal notice names the real operator, if the build provides it (imprint.server.ts). */
function operatorFor(page: string, locale: string): Operator {
  const { operator } = siteConfig;
  if (page !== "imprint") return operator;
  const real = imprintOverride();
  return {
    ...operator,
    organisation: real.name ? { [locale]: real.name } : operator.organisation,
    address: real.address ?? operator.address,
    contactEmail: real.email ?? operator.contactEmail,
  };
}

/** Operator details from site.config.ts, so page texts stay reusable across projects. */
function fillPlaceholders(source: string, locale: string, operator: Operator): string {
  const organisation = localize(operator.organisation, locale);
  const email = `[${operator.contactEmail}](mailto:${operator.contactEmail})`;
  // Markdown hard line breaks (two spaces) keep the address lines together.
  const operatorBlock = [organisation, ...operator.address, operator.phone, email]
    .filter(Boolean)
    .join("  \n");
  const values: Record<string, string> = {
    organisation,
    operatorBlock,
    contactEmail: operator.contactEmail,
    statementDate: formatPartialDate(operator.statementDate, locale),
  };
  return source.replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match);
}

/** Loads content/pages/<name>.<locale>.md, falling back to the default locale. */
export async function loadPage(name: string, locale: string): Promise<StaticPage> {
  for (const candidate of [locale, siteConfig.defaultLocale]) {
    const file = path.resolve("content/pages", `${name}.${candidate}.md`);
    const source = await readFile(file, "utf8").catch(() => null);
    if (source === null) continue;

    const operator = operatorFor(name, locale);
    const { data, body } = parseFrontmatter(fillPlaceholders(source, locale, operator));
    const meta = pageMetaSchema.parse(data);
    const html = await renderMarkdown(body, { headingOffset: 0 });
    return { ...meta, locale: candidate, html: obfuscateEmail(html, operator.contactEmail) };
  }
  throw new Response(`Page "${name}" not found`, { status: 404 });
}
