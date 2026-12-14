import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { EventCard, type EventWithPackages } from "@/components/EventCard";
import { buttonClass } from "@/components/ui";
import { IconArrow, IconBillboard, IconCalendar, IconCheck, IconReceipt, IconShield, IconStar } from "@/components/Icons";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("home");
  const supabase = await createClient();

  const today = new Date().toISOString().slice(0, 10);
  const [{ data: events }, { count }] = await Promise.all([
    supabase
      .from("events")
      .select("*, sponsorship_packages(price_aed, slots_total, slots_taken)")
      .eq("status", "published")
      .gte("end_date", today)
      .order("start_date")
      .limit(6),
    supabase.from("events").select("id", { count: "exact", head: true }).eq("status", "published"),
  ]);

  const steps = [
    { title: t("forOrganizers"), items: [t("org1"), t("org2"), t("org3"), t("org4")] },
    { title: t("forSponsors"), items: [t("sp1"), t("sp2"), t("sp3"), t("sp4")] },
  ];
  const why = [
    { title: t("why1Title"), body: t("why1") },
    { title: t("why2Title"), body: t("why2") },
    { title: t("why3Title"), body: t("why3") },
  ];

  const channels = [
    { icon: <IconCalendar />, title: t("channelEventsTitle"), body: t("channelEventsBody"), href: "/events", cta: t("ctaSponsor"), owner: "/signup?role=organizer", ownerCta: t("ctaOrganizer") },
    { icon: <IconBillboard />, title: t("spacesTitle"), body: t("spacesBody"), href: "/spaces", cta: t("spacesCta"), owner: "/signup?role=media_owner", ownerCta: t("spacesOwnerCta") },
    { icon: <IconStar />, title: t("influencersTitle"), body: t("influencersBody"), href: "/influencers", cta: t("influencersCta"), owner: "/signup?role=agency", ownerCta: t("influencersAgencyCta") },
  ];
  const whyIcons = [<IconCheck key="c" />, <IconShield key="s" />, <IconReceipt key="r" />];
  const stats = [
    { value: String(count ?? 0), label: t("statsEvents") },
    { value: "7", label: t("statsEmirates") },
    { value: "100%", label: t("statsSafe") },
  ];

  return (
    <>
      {/* Hero: bold type on white, with a yellow blob holding the three channels */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
          <div>
            <span className="inline-block rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold text-navy-900">
              {t("badge")}
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.02] text-navy-900 sm:text-6xl">{t("title")}</h1>
            <p className="mt-6 max-w-xl text-lg text-navy-700">{t("subtitle")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className={`${buttonClass.dark} px-6 py-3 text-base`}>
                {t("ctaSponsor")} <IconArrow />
              </Link>
              <Link href="/signup?role=organizer" className={`${buttonClass.secondary} px-6 py-3 text-base`}>
                {t("ctaOrganizer")}
              </Link>
            </div>
            <p className="mt-6 text-sm font-medium text-navy-700">
              <span className="me-2 inline-block h-2.5 w-2.5 rounded-full bg-gold-500 align-middle" />
              {t("foundingBanner")}
            </p>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="blob absolute inset-0 bg-gold-500" />
            <div className="blob absolute -end-6 -top-6 h-24 w-24 bg-gold-300" />
            <div className="relative flex h-full flex-col justify-center gap-4 p-10">
              {channels.map((c, i) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className={`flex items-center gap-4 rounded-3xl bg-white p-4 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 ${
                    i === 1 ? "ms-8" : i === 2 ? "ms-3" : ""
                  }`}
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-900">{c.icon}</span>
                  <span className="text-sm font-bold leading-snug text-navy-900">{c.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Stats as yellow circles on a thin line */}
        <div className="mx-auto max-w-4xl px-4 pb-16">
          <div className="relative grid grid-cols-3 gap-4">
            <div className="absolute inset-x-[16%] top-12 h-px bg-navy-900" />
            {stats.map((s) => (
              <div key={s.label} className="relative flex flex-col items-center text-center">
                <span className="grid h-24 w-24 place-items-center rounded-full bg-gold-500 font-[family-name:var(--font-display)] text-2xl font-black text-navy-900">
                  {s.value}
                </span>
                <span className="mt-3 max-w-[10rem] text-xs font-medium text-navy-700">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three channels */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          {channels.map((c) => (
            <div key={c.href} className="relative flex flex-col overflow-hidden rounded-[2rem] border border-navy-100 bg-white p-7">
              <div className="blob absolute -end-12 -top-12 h-36 w-36 bg-gold-300" />
              <span className="relative grid h-14 w-14 place-items-center rounded-full bg-navy-900 text-gold-400">{c.icon}</span>
              <h2 className="relative mt-6 text-2xl font-extrabold leading-tight text-navy-900">{c.title}</h2>
              <p className="mt-3 flex-1 text-sm text-navy-700">{c.body}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link href={c.href} className={buttonClass.primary}>
                  {c.cta}
                </Link>
                <Link href={c.owner} className="inline-flex items-center px-2 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4">
                  {c.ownerCta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works: yellow wave band with an oversized vertical word */}
      <section id="how" className="relative mt-16">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-16 w-full text-gold-500 sm:h-24" aria-hidden>
          <path fill="currentColor" d="M0,80 C240,10 480,10 720,60 C960,110 1200,110 1440,40 L1440,120 L0,120 Z" />
        </svg>
        <div className="bg-gold-500">
          <div className="mx-auto flex max-w-6xl gap-8 px-4 pb-20 pt-6">
            <span className="side-word hidden text-7xl text-navy-900 md:block">{t("howTitle")}</span>
            <div className="flex-1">
              <h2 className="mb-8 text-4xl font-black text-navy-900 md:hidden">{t("howTitle")}</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {steps.map((s) => (
                  <div key={s.title} className="rounded-[2rem] bg-white p-7">
                    <h3 className="mb-5 font-[family-name:var(--font-display)] text-xl font-extrabold">{s.title}</h3>
                    <ol className="space-y-4">
                      {s.items.map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy-900 text-xs font-bold text-gold-400">
                            {i + 1}
                          </span>
                          <span className="text-navy-700">{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why: round yellow icons */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="mb-10 text-4xl font-black text-navy-900">{t("whyTitle")}</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {why.map((w, i) => (
            <div key={w.title}>
              <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-500 text-navy-900">{whyIcons[i]}</span>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-extrabold">{w.title}</h3>
              <p className="mt-2 text-navy-700">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-4xl font-black text-navy-900">{t("upcoming")}</h2>
          <Link href="/events" className="text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4">
            {t("seeAll")}
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(events as EventWithPackages[] | null)?.map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      </section>
    </>
  );
}
