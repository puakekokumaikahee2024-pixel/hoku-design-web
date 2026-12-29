import type { ReactNode } from "react";
import Image from "next/image";
import { Shippori_Mincho } from "next/font/google";
import { setRequestLocale } from "next-intl/server";
import { KARTE, karteLang } from "@/lib/karte";
import { KarteNav } from "../../../components/karte/KarteNav";
import { Link } from "../../../components/karte/navigation";

const mincho = Shippori_Mincho({
  variable: "--font-karte",
  weight: ["500", "600"],
  subsets: ["latin"],
  preload: false,
  fallback: ["Hiragino Mincho ProN", "Yu Mincho", "serif"],
});

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function KarteLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = karteLang(locale);
  const { nav } = KARTE[lang];
  const links = [
    { href: "/apps/karte", label: nav.home },
    { href: "/apps/karte/support", label: nav.support },
    { href: "/apps/karte/privacy", label: nav.privacy },
  ];

  return (
    <div
      lang={lang}
      className={`${mincho.variable} flex flex-1 flex-col bg-[#0b1624] text-[#dfe3e8] [color-scheme:dark] selection:bg-[#e3c38e] selection:text-[#0b1624]`}
    >
      <header className="border-b border-[#e3c38e]/20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3 sm:px-8">
          <Link href="/" className="flex items-center gap-2 py-1 text-sm font-medium text-[#f8f6ef]">
            <Image src="/logo.png" alt="" width={32} height={32} className="size-8" />
            HOKU Design
          </Link>
          <KarteNav lang={lang} label={nav.label} links={links} />
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[#e3c38e]/20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-8 text-sm text-[#94a0b0] sm:px-8">
          <ul className="flex flex-wrap gap-x-5">
            {links.slice(1).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-2 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>© 2026 HOKU Design</p>
        </div>
      </footer>
    </div>
  );
}
