"use client";

import { usePathname } from "@/i18n/routing";
import type { KarteLang } from "@/lib/karte";
import { Link } from "./navigation";

type Props = {
  lang: KarteLang;
  label: string;
  links: { href: string; label: string }[];
};

export function KarteNav({ lang, label, links }: Props) {
  const pathname = usePathname();
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
      <nav aria-label={label}>
        <ul className="flex flex-wrap gap-x-5">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="inline-block py-2 text-[#c9d0da] underline-offset-8 hover:text-white aria-[current=page]:text-[#e3c38e] aria-[current=page]:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="flex gap-x-3" aria-label="言語 / Language">
        {(["ja", "en"] as const).map((code) => (
          <li key={code}>
            <Link
              href={pathname}
              locale={code}
              lang={code}
              aria-current={lang === code ? "true" : undefined}
              className="inline-block py-2 text-[#94a0b0] hover:text-white aria-[current=true]:text-[#f8f6ef]"
            >
              {code === "ja" ? "日本語" : "English"}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
