import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui";
import { PixelHero } from "@/components/PixelHero";
import { PixelCta, SectionHeading } from "@/components/PixelBlocks";
import { IconArrow, IconCheck, IconReceipt, IconShield, IconStar } from "@/components/Icons";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "about" });
  return { title: t("metaTitle") };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("about");

  const values = [
    { icon: <IconShield />, title: t("value1Title"), body: t("value1Body") },
    { icon: <IconReceipt />, title: t("value2Title"), body: t("value2Body") },
    { icon: <IconCheck />, title: t("value3Title"), body: t("value3Body") },
    { icon: <IconStar />, title: t("value4Title"), body: t("value4Body") },
  ];
  const stats = [
    { value: "7", label: t("statEmirates") },
    { value: "3", label: t("statChannels") },
    { value: "2", label: t("statLanguages") },
    { value: "1", label: t("statInvoice") },
  ];

  return (
    <>
      <PixelHero
        label={`[ ${t("eyebrow")} ]`}
        title={t("title")}
        intro={t("intro")}
        word="About"
        aside={
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border-2 border-navy-900 bg-white p-4">
                <span className="font-pixel text-5xl font-bold leading-none text-navy-900">{s.value}</span>
                <p className="mt-2 text-xs font-semibold uppercase text-navy-900">{s.label}</p>
              </div>
            ))}
          </div>
        }
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 md:grid-cols-2">
        <div className="rounded-[2rem] border-2 border-navy-900 bg-gold-100 p-8">
          <span className="font-pixel text-sm text-navy-900">[01]</span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase text-navy-900">{t("missionTitle")}</h2>
          <p className="mt-4 text-navy-900">{t("missionBody")}</p>
        </div>
        <div className="rounded-[2rem] border-2 border-navy-900 bg-white p-8">
          <span className="font-pixel text-sm text-navy-900">[02]</span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase text-navy-900">{t("storyTitle")}</h2>
          <p className="mt-4 text-navy-900">{t("storyBody")}</p>
        </div>
      </section>

      <section className="border-y-2 border-navy-900 bg-gold-100 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading index="03/04" title={t("valuesTitle")} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="px-lift rounded-2xl border-2 border-navy-900 bg-white p-6">
                <span className="grid h-14 w-14 place-items-center rounded-xl border-2 border-navy-900 bg-gold-500 text-navy-900">{v.icon}</span>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold uppercase text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-500">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PixelCta title={t("ctaTitle")} body={t("ctaBody")} word="Go!">
        <Link href="/signup" className={`${buttonClass.dark} px-6 py-3 text-base`}>
          {t("ctaButton")} <IconArrow />
        </Link>
        <Link href="/services" className={`${buttonClass.secondary} px-6 py-3 text-base`}>
          {t("ctaSecondary")}
        </Link>
      </PixelCta>
    </>
  );
}
