import { Link, useLocation } from "react-router";

import { useLocale, useMessages } from "~/lib/i18n";
import { pagePath, parsePath } from "~/lib/i18n/locale";

/** Legal notice and privacy policy: in the page footer and at the end of the menu. */
export function LegalLinks({ className, onFollow }: { className?: string; onFollow?: (to: string) => void }) {
  const m = useMessages();
  const locale = useLocale();
  const current = parsePath(useLocation().pathname).page;

  return (
    <nav aria-label={m.nav.legal} className={className}>
      <ul className="flex flex-wrap gap-x-6 gap-y-1">
        {(["imprint", "privacy"] as const).map((page) => (
          <li key={page}>
            <Link
              to={pagePath(locale, page)}
              onClick={() => onFollow?.(pagePath(locale, page))}
              aria-current={current === page ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-sm text-body-sm text-text underline underline-offset-4 hover:decoration-2 aria-[current=page]:font-semibold"
            >
              {m.nav[page]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
