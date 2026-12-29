import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { KARTE, karteLang } from "@/lib/karte";
import { Article, karteMetadata, MailLink, MINCHO } from "../../../../components/karte/shared";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return karteMetadata((await params).locale, "/privacy");
}

export default async function KartePrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = karteLang(locale);
  const t = KARTE[lang].privacy;

  return (
    <Article heading={t.heading} lead={t.lead} note={t.updated}>
      {t.sections.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className={`${MINCHO} text-xl text-[#f8f6ef]`}>{section.title}</h2>
          {section.body.map((p) => (
            <p key={p} className="mt-3 leading-loose">
              {p}
            </p>
          ))}
          {section.items && (
            <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed marker:text-[#e3c38e]">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <section className="mt-12">
        <h2 className={`${MINCHO} text-xl text-[#f8f6ef]`}>
          {lang === "ja" ? "10. お問い合わせ" : "10. Contact"}
        </h2>
        <p className="mt-3 leading-loose">HOKU Design</p>
        <p className="break-all">
          <MailLink />
        </p>
      </section>
    </Article>
  );
}
