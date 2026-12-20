import type { CSSProperties } from "react";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui";
import { IconArrow, IconBillboard, IconCalendar, IconCheck, IconReceipt, IconShield, IconStar } from "@/components/Icons";
import { BillboardIllustration, EventIllustration, InfluencerIllustration } from "@/components/ServiceIllustrations";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "services" });
  return { title: t("metaTitle") };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("services");
  const tHome = await getTranslations("home");
  const supabase = await createClient();
  const [{ count: events }, { count: spaces }, { count: influencers }] = await Promise.all([
    supabase.from("events").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("ad_spaces").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("influencers").select("id", { count: "exact", head: true }).eq("status", "published"),
  ]);
  const tabs = [
    { id: "events", colors: { "--ac": "#ffb48a", "--soft": "#fff3ea", "--strong": "#ff9461" }, href: "/events", title: t("eventsTitle"), short: t("eventsShort"), count: tHome("liveCount", { count: events ?? 0 }), art: <EventIllustration brand={t("illoBrand")} /> },
    {
      id: "spaces",
      colors: { "--ac": "#7fd6a8", "--soft": "#e9f8f0", "--strong": "#45bf81" },
      href: "/spaces",
      title: t("spacesTitle"),
      short: t("spacesShort"),
      count: tHome("liveCount", { count: spaces ?? 0 }),
      art: <BillboardIllustration ads={[t("illoAd1"), t("illoAd2"), t("illoAd3")]} />,
    },
    {
      id: "influencers",
      colors: { "--ac": "#b9a6ff", "--soft": "#f1edff", "--strong": "#9479ff" },
      href: "/influencers",
      title: t("influencersTitle"),
      short: t("influencersShort"),
      count: tHome("liveCount", { count: influencers ?? 0 }),
      art: <InfluencerIllustration live={t("illoLive")} />,
    },
  ];

  const services = [
    {
      id: "events",
      icon: <IconCalendar />,
      title: t("eventsTitle"),
      body: t("eventsBody"),
      points: [t("eventsPoint1"), t("eventsPoint2"), t("eventsPoint3")],
      href: "/events",
      cta: t("eventsCta"),
      owner: "/signup?role=organizer",
      ownerCta: t("eventsOwner"),
    },
    {
      id: "spaces",
      icon: <IconBillboard />,
      title: t("spacesTitle"),
      body: t("spacesBody"),
      points: [t("spacesPoint1"), t("spacesPoint2"), t("spacesPoint3")],
      href: "/spaces",
      cta: t("spacesCta"),
      owner: "/signup?role=media_owner",
      ownerCta: t("spacesOwner"),
    },
    {
      id: "influencers",
      icon: <IconStar />,
      title: t("influencersTitle"),
      body: t("influencersBody"),
      points: [t("influencersPoint1"), t("influencersPoint2"), t("influencersPoint3")],
      href: "/influencers",
      cta: t("influencersCta"),
      owner: "/signup?role=agency",
      ownerCta: t("influencersOwner"),
    },
  ];
  const included = [
    { icon: <IconShield />, title: t("included1Title"), body: t("included1Body") },
    { icon: <IconReceipt />, title: t("included2Title"), body: t("included2Body") },
    { icon: <IconCheck />, title: t("included3Title"), body: t("included3Body") },
    { icon: <IconStar />, title: t("included4Title"), body: t("included4Body") },
  ];

  return (
    <>
      {/* White "drawing board" with three big tabs; illustrations animate on hover or focus */}
      <section className="relative overflow-hidden bg-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{ backgroundImage: "radial-gradient(#d6d3c6 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gold-600">{t("eyebrow")}</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] text-navy-900 sm:text-6xl">{t("title")}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-navy-500">{t("intro")}</p>
          </div>
          <div className="svc-grid mt-14 grid gap-8 md:grid-cols-3">
            {tabs.map((tab, i) => (
              <Link
                key={tab.id}
                href={tab.href}
                style={tab.colors as CSSProperties}
                className="svc-tab sketch-border group flex flex-col border-[2.5px] border-navy-900 p-5 outline-none"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-display)] text-sm font-black text-navy-500">0{i + 1}</span>
                  <span className="rounded-full border border-navy-900 px-2.5 py-0.5 text-xs font-semibold">{tab.count}</span>
                </div>
                <div className="mt-3 aspect-[400/260] w-full" dir="ltr">
                  {tab.art}
                </div>
                <h2 className="mt-5 text-2xl font-black leading-tight text-navy-900">
                  <span className="svc-title">{tab.title}</span>
                </h2>
                <p className="mt-2 flex-1 text-sm text-navy-500">{tab.short}</p>
                <span className="svc-go mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-navy-900">
                  {t("browse")} <IconArrow />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 hidden text-center text-sm text-navy-500 [@media(hover:hover)]:block">✦ {t("hoverHint")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-6">
        <h2 className="text-4xl font-black text-navy-900">{t("detailsTitle")}</h2>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 pb-20 pt-8">
        {services.map((s, i) => (
          <div
            key={s.id}
            id={s.id}
            className={`grid scroll-mt-24 items-center gap-8 rounded-[2rem] border border-gold-300 p-8 md:grid-cols-[1fr_1.2fr] md:p-10 ${i % 2 ? "bg-white" : "bg-gold-100"}`}
          >
            <div>
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gold-400 text-navy-900">{s.icon}</span>
                <span className="font-[family-name:var(--font-display)] text-5xl font-black text-gold-400">0{i + 1}</span>
              </div>
              <h2 className="mt-6 text-3xl font-black text-navy-900">{s.title}</h2>
              <p className="mt-3 text-navy-700">{s.body}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href={s.href} className={`${buttonClass.dark} px-5 py-2.5`}>
                  {s.cta} <IconArrow />
                </Link>
                <Link href={s.owner} className="text-sm font-semibold text-navy-800 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-navy-900">
                  {s.ownerCta}
                </Link>
              </div>
            </div>
            <ul className="space-y-3">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-900 [&>svg]:h-4 [&>svg]:w-4">
                    <IconCheck />
                  </span>
                  <span className="pt-1 text-navy-800">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="bg-gold-100 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-4xl font-black text-navy-900">{t("includedTitle")}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((v) => (
              <div key={v.title} className="rounded-3xl border border-gold-300 bg-white p-6">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-400 text-navy-900">{v.icon}</span>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-500">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gold-400 px-8 py-14 sm:px-14">
          <div className="blob pointer-events-none absolute -bottom-16 -end-10 h-56 w-56 bg-white/70" />
          <h2 className="relative text-4xl font-black text-navy-900 sm:text-5xl">{t("ctaTitle")}</h2>
          <p className="relative mt-4 max-w-lg text-navy-800">{t("ctaBody")}</p>
          <Link href="/signup" className={`${buttonClass.dark} relative mt-8 px-6 py-3 text-base`}>
            {t("ctaButton")} <IconArrow />
          </Link>
        </div>
      </section>
    </>
  );
}
