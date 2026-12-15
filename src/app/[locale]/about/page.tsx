import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui";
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
      <section className="relative overflow-hidden bg-gold-400">
        <div className="blob pointer-events-none absolute -end-20 -top-10 h-72 w-72 bg-white/60" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 lg:pt-20">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-navy-900">{t("eyebrow")}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.05] text-navy-900 sm:text-6xl">{t("title")}</h1>
          <p className="mt-6 max-w-2xl text-lg text-navy-800">{t("intro")}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-20 md:grid-cols-2">
        <div className="rounded-[2rem] border border-gold-300 bg-gold-100 p-8">
          <h2 className="text-3xl font-black text-navy-900">{t("missionTitle")}</h2>
          <p className="mt-4 text-navy-700">{t("missionBody")}</p>
        </div>
        <div className="rounded-[2rem] border border-gold-300 bg-white p-8">
          <h2 className="text-3xl font-black text-navy-900">{t("storyTitle")}</h2>
          <p className="mt-4 text-navy-700">{t("storyBody")}</p>
        </div>
      </section>

      <section className="bg-gold-100 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-4xl font-black text-navy-900">{t("valuesTitle")}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-gold-300 bg-white p-6">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-400 text-navy-900">{v.icon}</span>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-500">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center text-4xl font-black text-navy-900">{t("numbersTitle")}</h2>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <span className="grid h-28 w-28 place-items-center rounded-full bg-gold-400 font-[family-name:var(--font-display)] text-4xl font-black text-navy-900">
                {s.value}
              </span>
              <span className="mt-3 text-sm font-medium text-navy-500">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gold-400 px-8 py-14 sm:px-14">
          <div className="blob pointer-events-none absolute -bottom-16 -end-10 h-56 w-56 bg-white/70" />
          <h2 className="relative text-4xl font-black text-navy-900 sm:text-5xl">{t("ctaTitle")}</h2>
          <p className="relative mt-4 max-w-lg text-navy-800">{t("ctaBody")}</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className={`${buttonClass.dark} px-6 py-3 text-base`}>
              {t("ctaButton")} <IconArrow />
            </Link>
            <Link href="/services" className={`${buttonClass.secondary} bg-transparent px-6 py-3 text-base`}>
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
