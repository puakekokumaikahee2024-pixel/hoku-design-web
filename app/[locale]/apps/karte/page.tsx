import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { KARTE, KARTE_ORIGIN, KARTE_SUBTITLE, KARTE_TITLE, karteLang } from "@/lib/karte";
import { SITE_NAME } from "@/lib/site";
import { karteMetadata, karteUrl, MINCHO, Phrases } from "../../../components/karte/shared";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return karteMetadata((await params).locale, "");
}

const SHOT = { width: 1850, height: 1041 };

export default async function KartePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = karteLang(locale);
  const t = KARTE[lang].home;
  const spaced = lang === "en";

  // 価格とストアURLは App Store 公開まで確定しないため載せない
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: `${KARTE_TITLE} ― ${KARTE_SUBTITLE}`,
    description: KARTE[lang].meta.home.description,
    url: karteUrl(lang, ""),
    image: `${KARTE_ORIGIN}/karte/og.jpg`,
    applicationCategory: "GameApplication",
    operatingSystem: "iOS, iPadOS",
    inLanguage: "ja",
    author: { "@type": "Person", name: "MIHO ADACHI" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: KARTE_ORIGIN },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="bg-linear-to-b from-[#16273d] to-[#0b1624]">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
          <p className="text-sm text-[#e3c38e]">{t.genre}</p>
          <p
            className={`${MINCHO} mt-5 text-[2.35rem] leading-[1.45] text-[#f8f6ef] sm:text-6xl sm:leading-[1.35]`}
          >
            <Phrases parts={t.catchcopy} spaced={spaced} />
          </p>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className="flex items-center gap-4">
              <Image
                src="/karte/icon.png"
                alt=""
                width={72}
                height={72}
                className="size-16 shrink-0 rounded-[22%] sm:size-[72px]"
              />
              <div>
                <h1 lang="ja" className={`${MINCHO} text-xl leading-snug text-[#f8f6ef] sm:text-2xl`}>
                  <span className="inline-block">{KARTE_TITLE}</span>
                  <span className="mt-1 block text-sm text-[#e3c38e] sm:text-base">
                    {KARTE_SUBTITLE}
                  </span>
                </h1>
                {t.titleNote && <p className="mt-1 text-sm text-[#94a0b0]">{t.titleNote}</p>}
              </div>
            </div>
            <div className="text-sm leading-relaxed">
              <p className="text-base text-[#f8f6ef]">{t.comingSoon}</p>
              <p className="text-[#94a0b0]">{t.platforms}</p>
            </div>
          </div>
          <Image
            src="/karte/title.jpg"
            alt={t.heroAlt}
            {...SHOT}
            preload
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="mt-12 h-auto w-full border border-[#e3c38e]/50"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[5fr_6fr]">
        <h2 className={`${MINCHO} text-[1.7rem] leading-[1.7] text-[#f8f6ef] sm:text-4xl sm:leading-[1.6]`}>
          <span className="sr-only">{t.storyLabel}: </span>
          {t.storyHeading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <div className={`${MINCHO} space-y-6 text-base leading-[2.1] sm:text-lg sm:leading-[2.1]`}>
          {t.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-label={t.featuresLabel} className="border-t border-[#e3c38e]/20">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 sm:px-8 sm:py-24 md:space-y-24">
          {t.features.map((f) => (
            <div key={f.image} className="grid items-center gap-x-12 gap-y-6 md:grid-cols-[5fr_8fr]">
              <div>
                <p className="text-sm text-[#e3c38e]">{f.label}</p>
                <h2 className={`${MINCHO} mt-3 text-2xl leading-relaxed text-[#f8f6ef] lg:text-[1.75rem]`}>
                  <Phrases parts={f.heading} spaced={spaced} />
                </h2>
                <p className="mt-4 leading-loose">{f.body}</p>
              </div>
              <Image
                src={f.image}
                alt={f.alt}
                {...SHOT}
                sizes="(min-width: 1152px) 640px, (min-width: 768px) 60vw, 100vw"
                className="h-auto w-full border border-[#e3c38e]/40"
              />
            </div>
          ))}
          {t.screenshotNote && <p className="text-sm text-[#94a0b0]">{t.screenshotNote}</p>}
        </div>
      </section>

      <section className="bg-[#111f31]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className={`${MINCHO} text-2xl leading-relaxed text-[#f8f6ef] sm:text-4xl`}>
            {t.priceHeading}
          </h2>
          <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
            {t.plans.map((plan) => (
              <div key={plan.chapters} className="border-t border-[#e3c38e]/50 py-6">
                <dt className="text-[#e3c38e]">{plan.chapters}</dt>
                <dd className={`${MINCHO} mt-2 text-3xl text-[#f8f6ef]`}>{plan.price}</dd>
                <dd className="mt-3 leading-loose">{plan.body}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[#f8f6ef]">
            {t.priceNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className={`${MINCHO} text-2xl text-[#f8f6ef]`}>{t.specLabel}</h2>
        <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {t.specs.map(([label, value]) => (
            <div key={label} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[14rem_1fr]">
              <dt className="text-sm text-[#94a0b0] sm:pt-0.5">{label}</dt>
              <dd className="text-[#f8f6ef]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm leading-loose text-[#94a0b0]">{t.fiction}</p>
      </section>
    </>
  );
}
