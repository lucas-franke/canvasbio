/**
 * The real postal address and e-mail of the operator. They come from the build environment,
 * not from site.config.ts: the repository may be public, and site.config.ts is also part of
 * the browser bundle. Fills legal notice, privacy policy and accessibility statement.
 *
 *   IMPRINT_ADDRESS="Name|c/o …|Street 1|12345 Town"   (first line: the name)
 *   IMPRINT_EMAIL="contact@example.org"
 */
export function imprintOverride(env: NodeJS.ProcessEnv = process.env) {
  const [name, ...address] = (env.IMPRINT_ADDRESS ?? "")
    .split("|")
    .map((line) => line.trim())
    .filter(Boolean);
  const email = env.IMPRINT_EMAIL?.trim();
  return { name, address: name ? address : undefined, email: email || undefined };
}

const references = (text: string) => Array.from(text, (char) => `&#${char.codePointAt(0)};`).join("");

/**
 * Writes an e-mail address as character references, in the text and in "mailto:": browsers
 * and screen readers show it as usual (without JavaScript), simple address harvesters that
 * search the HTML don't find it. For rendered HTML only (Markdown would decode it again).
 */
export function obfuscateEmail(html: string, email: string): string {
  return html
    .replaceAll(`mailto:${email}`, references(`mailto:${email}`))
    .replaceAll(email, references(email));
}
