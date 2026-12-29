import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  KARTE,
  KARTE_EMAIL,
  KARTE_ORIGIN,
  karteLang,
  type KartePage,
} from "@/lib/karte";
import { SITE_NAME } from "@/lib/site";

export const MINCHO = "font-[family-name:var(--font-karte)]";

export function karteUrl(lang: "ja" | "en", page: KartePage) {
  return `${KARTE_ORIGIN}${lang === "en" ? "/en" : ""}/apps/karte${page}`;
}

export function karteMetadata(locale: string, page: KartePage): Metadata {
  const lang = karteLang(locale);
  const key = page === "" ? "home" : page === "/support" ? "support" : "privacy";
  const { title, description } = KARTE[lang].meta[key];
  const url = karteUrl(lang, page);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ja: karteUrl("ja", page), en: karteUrl("en", page) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: lang === "ja" ? "ja_JP" : "en_US",
      type: "website",
      images: [{ url: `${KARTE_ORIGIN}/karte/og.jpg`, width: 1200, height: 552 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** 文節の途中で折り返さないための見出し用テキスト */
export function Phrases({ parts, spaced }: { parts: string[]; spaced: boolean }) {
  return parts.map((part, i) => (
    <span key={part} className="inline-block">
      {part}
      {spaced && i < parts.length - 1 && "\u00a0"}
    </span>
  ));
}

export function MailLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={`mailto:${KARTE_EMAIL}`}
      className={`text-[#e3c38e] underline underline-offset-4 hover:text-[#f5dcae] ${className}`}
    >
      {KARTE_EMAIL}
    </a>
  );
}

/** サポートとプライバシーポリシーで共通の、読み物用レイアウト */
export function Article({
  heading,
  lead,
  note,
  children,
}: {
  heading: string;
  lead: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
      <h1 className={`${MINCHO} text-3xl leading-snug text-[#f8f6ef] sm:text-4xl`}>{heading}</h1>
      <p className="mt-6 leading-loose">{lead}</p>
      {note && <p className="mt-3 text-sm text-[#94a0b0]">{note}</p>}
      {children}
    </article>
  );
}
