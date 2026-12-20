import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { pick } from "@/lib/format";
import { buttonClass } from "@/components/ui";
import type { CSSProperties } from "react";
import { IconArrow, IconBillboard, IconCalendar, IconStar } from "@/components/Icons";
import { BillboardIllustration } from "@/components/ServiceIllustrations";
import { PixelArrowUp, PixelHeart, PixelMail, PixelMouse, PixelSmiley, PixelStar } from "@/components/PixelArt";

type Featured = { kind: "event" | "space" | "influencer"; href: string; title: string; body: string; image: string | null };

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("home");
  const ts = await getTranslations("services");
  const supabase = await createClient();

  const today = new Date().toISOString().slice(0, 10);
  const [{ data: event }, { data: space }, { data: influencer }, { count: events }, { count: spaces }, { count: influencers }] =
    await Promise.all([
      supabase
        .from("events")
        .select("id, title_en, title_ar, description_en, description_ar, cover_image_url")
        .eq("status", "published")
        .gte("end_date", today)
        .order("start_date")
        .limit(1)
        .maybeSingle(),
      supabase
        .from("ad_spaces")
        .select("id, title_en, title_ar, description_en, description_ar, cover_image_url")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("influencers")
        .select("id, name, bio_en, bio_ar, avatar_url")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase.from("events").select("id", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("ad_spaces").select("id", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("influencers").select("id", { count: "exact", head: true }).eq("status", "published"),
    ]);

  const featured: Featured[] = [];
  if (event)
    featured.push({ kind: "event", href: `/events/${event.id}`, title: pick(event, "title", locale), body: pick(event, "description", locale), image: event.cover_image_url });
  if (space)
    featured.push({ kind: "space", href: `/spaces/${space.id}`, title: pick(space, "title", locale), body: pick(space, "description", locale), image: space.cover_image_url });
  if (influencer)
    featured.push({ kind: "influencer", href: `/influencers/${influencer.id}`, title: influencer.name, body: pick(influencer, "bio", locale), image: influencer.avatar_url });

  const channels = [
    { icon: <IconCalendar />, count: events ?? 0, title: t("channelEventsTitle"), body: t("channelEventsBody"), href: "/events", cta: t("ctaSponsor"), owner: "/signup?role=organizer", ownerCta: t("ctaOrganizer") },
    { icon: <IconBillboard />, count: spaces ?? 0, title: t("spacesTitle"), body: t("spacesBody"), href: "/spaces", cta: t("spacesCta"), owner: "/signup?role=media_owner", ownerCta: t("spacesOwnerCta") },
    { icon: <IconStar />, count: influencers ?? 0, title: t("influencersTitle"), body: t("influencersBody"), href: "/influencers", cta: t("influencersCta"), owner: "/signup?role=agency", ownerCta: t("influencersAgencyCta") },
  ];
  const stats = [
    { value: String(events ?? 0), label: t("statsEvents") },
    { value: String(spaces ?? 0), label: t("statSpaces") },
    { value: String(influencers ?? 0), label: t("statInfluencers") },
    { value: "7", label: t("statsEmirates") },
  ];
  const steps = [
    { title: t("forOrganizers"), items: [t("org1"), t("org2"), t("org3"), t("org4")] },
    { title: t("forSponsors"), items: [t("sp1"), t("sp2"), t("sp3"), t("sp4")] },
  ];
  const headline = t("title").split(" ");
  const faqs = [1, 2, 3, 4, 5].map((n) => ({ q: t(`faq${n}q` as "faq1q"), a: t(`faq${n}a` as "faq1a") }));
  const kindLabel = { event: t("typeEvent"), space: t("typeSpace"), influencer: t("typeInfluencer") };

  return (
    <>
      {/* Hero: pixel layout. Framed yellow panel, staggered headline, live billboard centrepiece, giant pixel wordmark */}
      <section className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="relative overflow-hidden rounded-[2rem] bg-gold-400 sm:rounded-[2.5rem]">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{ backgroundImage: "linear-gradient(#ffffff55 1px, transparent 1px), linear-gradient(90deg, #ffffff55 1px, transparent 1px)", backgroundSize: "32px 32px" }}
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-x-6 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:pb-20 lg:pt-14">
            {/* headline */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <span className="font-pixel text-sm text-navy-800">[1/3]</span>
              <h1 className="mt-3 font-[family-name:var(--font-display)] text-[2.6rem] font-semibold uppercase leading-[0.95] tracking-tight text-navy-900 sm:text-6xl lg:text-[3.6rem]">
                {headline.map((w, i) => (
                  <span key={i} className={`block ${["ps-[22%]", "", "ps-[12%]", ""][i % 4]}`}>
                    {i === 2 && <span className="me-3 inline-block h-2.5 w-2.5 translate-y-[-0.2em] bg-navy-900 align-middle" />}
                    {w}
                  </span>
                ))}
              </h1>
            </div>

            {/* centrepiece: a live billboard screen with pixel stickers floating around it */}
            <div className="relative z-10 mx-auto mt-10 w-full max-w-md lg:col-span-5 lg:col-start-5 lg:row-span-3 lg:row-start-1 lg:mt-10 lg:max-w-none xl:-me-8 xl:ms-6">
              <PixelMail className="px-bob absolute -end-2 -top-4 z-20 w-14 rotate-12 sm:w-16" />
              <PixelSmiley className="px-bob px-bob-2 absolute -start-4 top-10 z-20 w-11 -rotate-12 sm:w-12" />
              <PixelHeart className="px-bob px-bob-3 absolute -bottom-2 end-8 z-20 w-10" />
              <PixelStar className="px-bob px-bob-2 absolute -start-2 bottom-16 z-20 w-10" />
              <div className="svc-tab svc-always -rotate-3 rounded-[2rem] border-[3px] border-navy-900 bg-white p-4 shadow-[12px_12px_0_0_#111111]" style={{ "--ac": "#ecd060", "--soft": "#ffffff", "--strong": "#ecd060" } as CSSProperties}>
                <div className="flex items-center gap-1.5 pb-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-navy-900" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-navy-900" />
                  <span className="ms-auto font-pixel text-[10px] text-navy-500">LIVE · DXB</span>
                </div>
                <div className="aspect-[400/260] rounded-2xl border-2 border-navy-900 bg-gold-100 p-2" dir="ltr">
                  <BillboardIllustration ads={[ts("illoAd1"), ts("illoAd2"), ts("illoAd3")]} />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {channels.map((c) => (
                    <Link key={c.href} href={c.href} className="grid place-items-center rounded-xl border-2 border-navy-900 bg-gold-400 py-2 text-navy-900 transition hover:bg-gold-500" aria-label={c.title}>
                      {c.icon}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* stat */}
            <div className="mt-10 lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:mt-4 lg:text-end">
              <div className="flex items-end gap-3 lg:justify-end">
                <PixelArrowUp className="mb-2 w-7 text-navy-900" />
                <span className="font-pixel text-7xl font-bold leading-none text-navy-900">7</span>
                <span className="pb-1 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase text-navy-800">{t("heroStatLabel")}</span>
              </div>
              <p className="mt-3 text-sm text-navy-800 lg:ms-auto lg:max-w-[16rem]">{t("heroStatBody")}</p>
            </div>

            {/* channel rail */}
            <div className="hidden lg:col-start-12 lg:row-start-2 lg:flex lg:justify-end">
              <div className="flex flex-col gap-2 rounded-2xl bg-white/50 p-2 backdrop-blur">
                {channels.map((c) => (
                  <Link key={c.href} href={c.href} className="grid h-11 w-11 place-items-center rounded-xl text-navy-900 transition hover:bg-white" aria-label={c.title}>
                    {c.icon}
                  </Link>
                ))}
              </div>
            </div>

            {/* giant word 1 */}
            <div aria-hidden dir="ltr" className="pointer-events-none order-first mt-2 select-none font-pixel text-[24vw] font-bold uppercase leading-[0.8] text-white lg:order-none lg:col-span-8 lg:col-start-1 lg:row-start-2 lg:-mt-2 lg:self-end lg:text-[10.5rem] rtl:text-right">
              <span className="hidden lg:inline">Omni</span>
            </div>
            <div aria-hidden dir="ltr" className="pointer-events-none mt-10 select-none font-pixel text-[24vw] font-bold uppercase leading-[0.8] text-white lg:hidden">
              Omni
            </div>

            {/* subtitle + CTAs */}
            <div className="mt-6 lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:mt-8">
              <p className="max-w-md text-base text-navy-800">{t("subtitle")}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/events" className={`${buttonClass.dark} rounded-xl px-6 py-3 text-base`}>
                  {t("ctaSponsor")} <IconArrow />
                </Link>
                <Link href="/signup?role=organizer" className="inline-flex items-center rounded-xl bg-white/60 px-6 py-3 text-base font-semibold text-navy-900 transition hover:bg-white">
                  {t("ctaOrganizer")}
                </Link>
              </div>
            </div>

            {/* side note */}
            <p className="mt-8 text-sm text-navy-800 lg:col-span-3 lg:col-start-10 lg:row-start-3 lg:mt-10 lg:self-start lg:text-end">{t("heroSideNote")}</p>

            {/* giant word 2 */}
            <div aria-hidden dir="ltr" className="pointer-events-none mt-4 select-none text-end font-pixel text-[14.5vw] font-bold uppercase leading-[0.8] text-white lg:col-span-7 lg:col-start-6 lg:row-start-4 lg:-mt-6 lg:text-[7.4rem]">
              Promote
            </div>
          </div>

          {/* scroll notch */}
          <div className="absolute bottom-0 left-1/2 z-20 hidden -translate-x-1/2 lg:block">
            <div className="flex flex-col items-center gap-1 rounded-t-[2rem] bg-white px-10 pb-2 pt-3 text-[11px] whitespace-nowrap text-navy-500">
              <PixelMouse className="w-3.5 text-navy-500" />
              {t("scrollHint")}
            </div>
          </div>
        </div>
      </section>

      {/* White services band, joined to the hero by a notch */}
      <section className="relative bg-white text-navy-900">
        <svg viewBox="0 0 200 40" className="absolute -top-[39px] left-1/2 h-10 w-48 -translate-x-1/2 text-white" aria-hidden>
          <path fill="currentColor" d="M0,40 C70,40 88,0 100,0 C112,0 130,40 200,40 Z" />
        </svg>
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">✦ {t("servicesEyebrow")}</p>
              <h2 className="mt-3 max-w-xl text-4xl font-bold leading-tight">
                {t("servicesTitle")} <span className="rounded-xl bg-gold-400 px-2">{t("servicesAccent")}</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-navy-500">{t("servicesBody")}</p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {channels.map((c) => (
              <div key={c.href} className="group flex flex-col rounded-3xl border border-gold-300 bg-gold-100 p-7 transition hover:-translate-y-1 hover:border-gold-500">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gold-400 text-navy-900 transition group-hover:rotate-6">{c.icon}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-800">{t("liveCount", { count: c.count })}</span>
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm text-navy-700">{c.body}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={c.href} className={buttonClass.primary}>
                    {c.cta}
                  </Link>
                  <Link href={c.owner} className="text-sm font-semibold text-navy-800 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-navy-900">
                    {c.ownerCta}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center">
                <span className="grid h-28 w-28 place-items-center rounded-full bg-gold-400 font-pixel text-4xl font-bold text-navy-900">
                  {s.value}
                </span>
                <span className="mt-3 text-xs font-medium text-navy-500">{s.label}</span>
              </div>
            ))}
          </div>

          <p className="mt-14 flex flex-wrap items-center justify-center gap-3 rounded-full bg-gold-100 px-6 py-3 text-center text-sm text-navy-800">
            <span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-bold text-navy-900">0%</span>
            {t("foundingBanner")}
            <Link href="/signup" className="font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4">
              {t("offerCta")}
            </Link>
          </p>
        </div>
      </section>

      {/* Featured listings: big mixed-weight heading, numbered white cards */}
      {featured.length > 0 && (
        <section className="relative overflow-hidden bg-gold-100 py-20">
          <div className="blob pointer-events-none absolute -end-16 top-10 h-48 w-48 bg-gold-400" />
          <div className="relative mx-auto max-w-6xl px-4">
            <h2 className="text-5xl uppercase leading-none text-navy-900 sm:text-7xl">
              <span className="font-black">{t("featuredBold")}</span> <span className="font-light">{t("featuredLight")}</span>
            </h2>
            <div className="mt-12 space-y-6">
              {featured.map((f, i) => (
                <Link
                  key={f.href}
                  href={f.href}
                  className="group relative grid items-center gap-6 overflow-hidden rounded-[2rem] border border-gold-300 bg-white p-5 text-navy-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md md:grid-cols-[18rem_1fr] md:p-6"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-gold-300">
                    {f.image && <img src={f.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />}
                  </div>
                  <div className="pe-16">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">{kindLabel[f.kind]}</p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">{f.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm text-navy-500">{f.body}</p>
                    <span className="mt-5 inline-flex items-center gap-3 rounded-full bg-gold-400 py-1.5 pe-1.5 ps-4 text-sm font-semibold text-navy-900">
                      {t("viewDetails")}
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-navy-900">
                        <IconArrow />
                      </span>
                    </span>
                  </div>
                  <span className="absolute end-6 top-4 font-[family-name:var(--font-display)] text-6xl font-black text-gold-400">
                    {i + 1}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How it works: oversized vertical word, yellow step cards */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex gap-8">
          <span className="side-word hidden text-7xl text-navy-900 md:block">{t("howTitle")}</span>
          <div className="flex-1">
            <h2 className="mb-8 text-4xl font-black text-navy-900 md:hidden">{t("howTitle")}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {steps.map((s) => (
                <div key={s.title} className="rounded-[2rem] bg-gold-400 p-7 text-navy-900">
                  <h3 className="mb-6 font-[family-name:var(--font-display)] text-xl font-bold">{s.title}</h3>
                  <ol className="space-y-5">
                    {s.items.map((item, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-navy-900">
                          {i + 1}
                        </span>
                        <span className="pt-1 text-navy-800">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gold-100 py-20 text-navy-900">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">✦ {t("faqEyebrow")}</p>
            <h2 className="mt-3 text-4xl font-bold leading-tight">
              {t("faqTitle")} <span className="rounded-xl bg-gold-400 px-2">{t("faqAccent")}</span>
            </h2>
            <div className="blob mt-10 hidden h-40 w-40 bg-gold-400 lg:block" />
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group rounded-2xl border border-gold-300 bg-white p-5 open:border-gold-500" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-900 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-navy-500">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Let's talk */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gold-400 px-8 py-14 sm:px-14">
          <div className="blob pointer-events-none absolute -bottom-16 -end-10 h-56 w-56 bg-white/70" />
          <h2 className="relative text-5xl font-black text-navy-900 sm:text-7xl">{t("talkTitle")}</h2>
          <p className="relative mt-4 max-w-lg text-navy-800">{t("talkBody")}</p>
          <Link href="/signup" className={`${buttonClass.dark} relative mt-8 px-6 py-3 text-base`}>
            {t("talkCta")} <IconArrow />
          </Link>
        </div>
      </section>
    </>
  );
}
