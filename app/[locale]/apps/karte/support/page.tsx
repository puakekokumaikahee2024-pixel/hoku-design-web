import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { KARTE, karteLang } from "@/lib/karte";
import { Article, karteMetadata, MailLink, MINCHO } from "../../../../components/karte/shared";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return karteMetadata((await params).locale, "/support");
}

export default async function KarteSupportPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = KARTE[karteLang(locale)].support;

  return (
    <Article heading={t.heading} lead={t.lead}>
      <section className="mt-12 border border-[#e3c38e]/40 bg-[#111f31] p-6 sm:p-8">
        <h2 className={`${MINCHO} text-xl text-[#f8f6ef]`}>{t.contactHeading}</h2>
        <p className="mt-4 text-lg break-all">
          <MailLink />
        </p>
        <p className="mt-4 leading-loose">{t.contactBody}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed marker:text-[#e3c38e]">
          {t.contactItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-[#f8f6ef]">{t.contactCaution}</p>
      </section>

      {t.faqs.map((group) => (
        <section key={group.heading} className="mt-16">
          <h2 className={`${MINCHO} border-b border-[#e3c38e]/40 pb-3 text-2xl text-[#f8f6ef]`}>
            {group.heading}
          </h2>
          <div className="divide-y divide-white/10">
            {group.items.map((faq) => (
              <div key={faq.q} className="py-7">
                <h3 className="font-semibold leading-relaxed text-[#f8f6ef]">{faq.q}</h3>
                {faq.a.map((p) => (
                  <p key={p} className="mt-3 leading-loose">
                    {p}
                  </p>
                ))}
                {faq.steps && (
                  <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed marker:text-[#e3c38e]">
                    {faq.steps.map((step) => (
                      <li key={step} className="pl-1">
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
                {faq.link && (
                  <p className="mt-4">
                    <a
                      href={faq.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e3c38e] underline underline-offset-4 hover:text-[#f5dcae]"
                    >
                      {faq.link.label}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </Article>
  );
}
