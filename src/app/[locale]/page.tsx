import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { pick } from "@/lib/format";
import { buttonClass } from "@/components/ui";
import type { CSSProperties, ReactNode } from "react";
import { IconArrow, IconBillboard, IconCalendar, IconStar } from "@/components/Icons";
import { BillboardIllustration } from "@/components/ServiceIllustrations";
import { PixelCta, SectionHeading } from "@/components/PixelBlocks";
import { FeaturedListings, type ListingTab } from "@/components/FeaturedListings";
import { PixelArrowUp, PixelHeart, PixelMail, PixelMouse, PixelSmiley, PixelStar } from "@/components/PixelArt";

type Featured = { kind: "event" | "space" | "influencer"; href: string; title: string; body: string; image: string | null };

function SampleArt({ hue, icon }: { hue: string; icon: ReactNode }) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden" style={{ background: hue }}>
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#ffffff66 1px, transparent 1px), linear-gradient(90deg, #ffffff66 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
      <span className="relative grid h-16 w-16 place-items-center rounded-xl border-2 border-navy-900 bg-white text-navy-900 shadow-[4px_4px_0_0_#111111]">{icon}</span>
    </div>
  );
}

export default async function HomePage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ mock?: string }> }) {
  const { locale } = await params;
  const { mock } = await searchParams;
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

  const hues = ["#ecd060", "#f6e7a8", "#d9d2c3", "#f3c9a6", "#cfe3d4", "#e9dcf2"];
  const ev = [
    ["Dubai Food Festival 2027", "Dubai · 14 Feb 2027", "60,000 attendees", "From AED 15,000", "Festival"],
    ["Abu Dhabi Tech Summit", "Abu Dhabi · 3 Mar 2027", "8,500 attendees", "From AED 25,000", "Conference"],
    ["Sharjah Family Fun Run", "Sharjah · 21 Jan 2027", "4,000 attendees", "From AED 5,000", "Sports"],
    ["Marina Music Nights", "Dubai · 7 Feb 2027", "12,000 attendees", "From AED 9,500", "Concert"],
    ["RAK Adventure Expo", "Ras Al Khaimah · 18 Apr 2027", "6,000 attendees", "From AED 7,000", "Exhibition"],
  ];
  const sp = [
    ["Sheikh Zayed Road unipole", "Al Quoz, Dubai", "420,000 daily views", "AED 38,000 / week", "Billboard"],
    ["Dubai Mall atrium screen", "Downtown, Dubai", "95,000 daily views", "AED 22,000 / week", "Digital screen"],
    ["Corniche LED wall", "Corniche, Abu Dhabi", "140,000 daily views", "AED 18,500 / week", "Digital screen"],
    ["Airport road bridge banner", "Garhoud, Dubai", "310,000 daily views", "AED 27,000 / week", "Bridge banner"],
    ["City Centre mall lightbox", "Sharjah", "60,000 daily views", "AED 6,500 / week", "Mall"],
  ];
  const inf = [
    ["Sara Al Mansoori", "Food · Dubai", "Instagram 410K · TikTok 220K", "From AED 4,500", "Food"],
    ["Omar Khalid", "Tech · Abu Dhabi", "YouTube 860K · Instagram 150K", "From AED 9,000", "Tech"],
    ["Lina Haddad", "Fashion · Dubai", "Instagram 1.2M", "From AED 12,000", "Fashion"],
    ["Rashid Fitness", "Fitness · Sharjah", "TikTok 540K · Instagram 300K", "From AED 3,800", "Fitness"],
    ["Noor Travels", "Travel · Dubai", "Instagram 690K", "From AED 6,000", "Travel"],
  ];
  const toCards = (rows: string[][], base: string, icon: ReactNode) =>
    rows.map((r, i) => ({ href: `${base}/${i}`, image: null, title: r[0], meta: r[1], stat: r[2], price: r[3], chip: r[4], art: <SampleArt hue={hues[i % hues.length]} icon={icon} /> }));
  const tabs: ListingTab[] = [
    { key: "events", label: "Events", icon: <IconCalendar />, count: mock === "empty" ? 0 : 12, allHref: "/events", allLabel: "See all events", cta: "Sponsor", emptyTitle: "No live events yet", emptyBody: "Events appear here as soon as organisers publish them. List yours first and it will be featured on the home page.", ownerHref: "/signup?role=organizer", ownerCta: t("ctaOrganizer"), items: mock === "empty" ? [] : toCards(ev, "/events", <IconCalendar />) },
    { key: "spaces", label: "Billboards & screens", icon: <IconBillboard />, count: 8, allHref: "/spaces", allLabel: "See all spaces", cta: "Book", emptyTitle: "No live spaces yet", emptyBody: "", ownerHref: "/signup?role=media_owner", ownerCta: t("spacesOwnerCta"), items: toCards(sp, "/spaces", <IconBillboard />) },
    { key: "influencers", label: "Influencers", icon: <IconStar />, count: 15, allHref: "/influencers", allLabel: "See all influencers", cta: "Hire", emptyTitle: "No live influencers yet", emptyBody: "", ownerHref: "/signup?role=agency", ownerCta: t("influencersAgencyCta"), items: toCards(inf, "/influencers", <IconStar />) },
  ];
  const initialTab = mock === "spaces" ? 1 : mock === "influencers" ? 2 : 0;

  return (
    <>
      {/* Hero: pixel layout. Framed yellow panel, staggered headline, live billboard centrepiece, giant pixel wordmark */}
      <section className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="hero-fit relative overflow-hidden rounded-[2rem] bg-gold-400 sm:rounded-[2.5rem]">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{ backgroundImage: "linear-gradient(#ffffff55 1px, transparent 1px), linear-gradient(90deg, #ffffff55 1px, transparent 1px)", backgroundSize: "32px 32px" }}
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-x-6 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:pb-[calc(var(--u)*5)] lg:pt-[calc(var(--u)*3.5)]">
            {/* headline */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <h1 className="font-[family-name:var(--font-display)] text-[2.6rem] font-semibold uppercase leading-[0.95] tracking-tight text-navy-900 sm:text-6xl lg:text-[calc(var(--u)*3.6)]">
                {headline.map((w, i) => (
                  <span key={i} className={`block ${["ps-[22%]", "", "ps-[12%]", ""][i % 4]}`}>
                    {i === 2 && <span className="me-3 inline-block h-2.5 w-2.5 translate-y-[-0.2em] bg-navy-900 align-middle" />}
                    {w}
                  </span>
                ))}
              </h1>
            </div>

            {/* centrepiece: a live billboard screen with pixel stickers floating around it */}
            <div className="relative z-10 mx-auto mt-10 w-full max-w-md lg:col-span-5 lg:col-start-5 lg:row-span-3 lg:row-start-1 lg:mt-[calc(var(--u)*2.5)] lg:max-w-[calc(var(--u)*32)] xl:-me-8 xl:ms-6">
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
            <div className="mt-10 lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:mt-[calc(var(--u)*1)] lg:text-end">
              <div className="flex items-end gap-3 lg:justify-end">
                <PixelArrowUp className="mb-2 w-7 text-navy-900" />
                <span className="font-pixel text-7xl font-bold leading-none lg:text-[calc(var(--u)*4.5)] text-navy-900">7</span>
                <span className="pb-1 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase text-navy-800 lg:text-[calc(var(--u)*1.5)]">{t("heroStatLabel")}</span>
              </div>
              <p className="mt-3 text-sm text-navy-800 lg:ms-auto lg:max-w-[calc(var(--u)*16)] lg:text-[calc(var(--u)*0.875)]">{t("heroStatBody")}</p>
            </div>

            {/* channel rail */}
            <div className="hidden lg:col-start-12 lg:row-start-2 lg:flex lg:justify-end">
              <div className="flex flex-col gap-2 rounded-2xl border-2 border-navy-900 bg-white p-2">
                {channels.map((c) => (
                  <Link key={c.href} href={c.href} className="grid h-11 w-11 place-items-center rounded-xl lg:h-[calc(var(--u)*2.75)] lg:w-[calc(var(--u)*2.75)] text-navy-900 transition hover:bg-gold-500" aria-label={c.title}>
                    {c.icon}
                  </Link>
                ))}
              </div>
            </div>

            {/* giant word 1 */}
            <div aria-hidden dir="ltr" className="pointer-events-none order-first mt-2 select-none font-pixel text-[24vw] font-bold uppercase leading-[0.8] text-white lg:order-none lg:col-span-8 lg:col-start-1 lg:row-start-2 lg:-mt-[calc(var(--u)*0.5)] lg:self-end lg:text-[calc(var(--u)*10.5)] rtl:text-right">
              <span className="hidden lg:inline">Omni</span>
            </div>
            <div aria-hidden dir="ltr" className="pointer-events-none mt-10 select-none font-pixel text-[24vw] font-bold uppercase leading-[0.8] text-white lg:hidden">
              Omni
            </div>

            {/* subtitle + CTAs */}
            <div className="mt-6 lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:mt-[calc(var(--u)*2)]">
              <p className="max-w-md text-base text-navy-800 lg:max-w-[calc(var(--u)*28)] lg:text-[calc(var(--u)*1)]">{t("subtitle")}</p>
              <div className="mt-6 lg:mt-[calc(var(--u)*1.5)] flex flex-wrap gap-3">
                <Link href="/events" className={`${buttonClass.dark} rounded-xl px-6 py-3 text-base lg:px-[calc(var(--u)*1.5)] lg:py-[calc(var(--u)*0.75)] lg:text-[calc(var(--u)*1)]`}>
                  {t("ctaSponsor")} <IconArrow />
                </Link>
                <Link href="/signup?role=organizer" className="inline-flex items-center rounded-xl border-2 border-navy-900 bg-white px-6 py-3 text-base font-semibold text-navy-900 lg:px-[calc(var(--u)*1.5)] lg:py-[calc(var(--u)*0.75)] lg:text-[calc(var(--u)*1)] transition hover:bg-gold-100">
                  {t("ctaOrganizer")}
                </Link>
              </div>
            </div>

            {/* side note */}
            <p className="mt-8 text-sm text-navy-800 lg:text-[calc(var(--u)*0.875)] lg:col-span-3 lg:col-start-10 lg:row-start-3 lg:mt-[calc(var(--u)*2.5)] lg:self-start lg:text-end">{t("heroSideNote")}</p>

            {/* giant word 2 */}
            <div aria-hidden dir="ltr" className="pointer-events-none mt-4 select-none text-end font-pixel text-[14.5vw] font-bold uppercase leading-[0.8] text-white lg:col-span-7 lg:col-start-6 lg:row-start-4 lg:-mt-[calc(var(--u)*1.5)] lg:text-[calc(var(--u)*7.4)]">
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

      <FeaturedListings title="Live on" accent="OmniPromote" body="A few hand-picked listings from each category. Swipe through, or open the full marketplace." tabs={tabs} initial={initialTab} />

      {/* Channels: three framed cards with live counts */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title={t("servicesTitle")} accent={t("servicesAccent")} />
          <p className="max-w-sm text-sm text-navy-500">{t("servicesBody")}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {channels.map((c, i) => (
            <div key={c.href} className="px-lift group flex flex-col rounded-2xl border-2 border-navy-900 bg-white p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-16 w-16 place-items-center rounded-xl border-2 border-navy-900 bg-gold-500 text-navy-900">{c.icon}</span>
                <span className="font-pixel text-xs text-navy-900">[0{i + 1}/03]</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold uppercase">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm text-navy-500">{c.body}</p>
              <span className="mt-4 w-fit rounded-md border-2 border-navy-900 bg-gold-100 px-2 py-0.5 text-xs font-semibold">{t("liveCount", { count: c.count })}</span>
              <div className="mt-6 flex flex-col items-start gap-3">
                <Link href={c.href} className={buttonClass.primary}>
                  {c.cta} <IconArrow />
                </Link>
                <Link href={c.owner} className="text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-4 underline-offset-4">
                  {c.ownerCta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border-2 border-navy-900 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col items-start gap-2 p-6 ${i % 2 ? "bg-gold-100" : "bg-white"} ${i > 0 ? "sm:border-s-2 sm:border-navy-900" : ""}`}>
              <span className="font-pixel text-5xl font-bold leading-none text-navy-900">{s.value}</span>
              <span className="text-xs font-semibold uppercase text-navy-900">{s.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-xl border-2 border-navy-900 bg-gold-500 px-6 py-3 text-center text-sm text-navy-900">
          <span className="font-pixel text-sm font-bold">0%</span>
          {t("foundingBanner")}
          <Link href="/signup" className="font-semibold underline decoration-2 underline-offset-4">
            {t("offerCta")}
          </Link>
        </p>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading title={t("howTitle")} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map((s, si) => (
            <div key={s.title} className={`rounded-2xl border-2 border-navy-900 p-7 text-navy-900 ${si === 0 ? "bg-gold-500" : "bg-white"}`}>
              <h3 className="mb-6 text-xl font-semibold uppercase">{s.title}</h3>
              <ol className="space-y-4">
                {s.items.map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md border-2 border-navy-900 font-pixel text-sm font-bold ${si === 0 ? "bg-white" : "bg-gold-500"}`}>
                      {i + 1}
                    </span>
                    <span className="pt-1.5">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y-2 border-navy-900 bg-gold-100 py-20 text-navy-900">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading title={t("faqTitle")} accent={t("faqAccent")} />
            <div aria-hidden className="mt-10 hidden grid-cols-4 gap-2 lg:grid lg:w-40">
              {[1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1].map((on, i) => (
                <span key={i} className={`aspect-square ${on ? "bg-gold-500" : ""}`} />
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group rounded-xl border-2 border-navy-900 bg-white p-5 open:bg-white" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border-2 border-navy-900 bg-gold-500 font-pixel text-navy-900 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-navy-500">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Let's talk */}
      <PixelCta title={t("talkTitle")} body={t("talkBody")} word="Hi!">
        <Link href="/signup" className={`${buttonClass.dark} px-6 py-3 text-base`}>
          {t("talkCta")} <IconArrow />
        </Link>
      </PixelCta>
    </>
  );
}
