import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { formatAed, formatCompact, formatDate, formatNumber, pick } from "@/lib/format";
import { getSession } from "@/lib/auth";
import { followersOf, lowestPrice } from "@/components/InfluencerCard";
import { FeaturedListings, type ListingCard, type ListingTab } from "@/components/FeaturedListings";
import type { AdSpaceRow, InfluencerRow } from "@/lib/types";
import { buttonClass } from "@/components/ui";
import type { CSSProperties, ReactNode } from "react";
import { IconArrow, IconBillboard, IconCalendar, IconStar } from "@/components/Icons";
import { BillboardIllustration } from "@/components/ServiceIllustrations";
import { PixelCta, SectionHeading } from "@/components/PixelBlocks";
import { PixelArrowUp, PixelHeart, PixelMail, PixelMouse, PixelSmiley, PixelStar } from "@/components/PixelArt";

const FEATURED_PER_TAB = 6;
const HUES = ["#ecd060", "#f6e7a8", "#d9d2c3", "#f3c9a6", "#cfe3d4", "#e9dcf2"];

/* Stand-in picture for a listing without a cover image. */
function PlaceholderArt({ hue, icon }: { hue: string; icon: ReactNode }) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden" style={{ background: hue }}>
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#ffffff66 1px, transparent 1px), linear-gradient(90deg, #ffffff66 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
      <span className="relative grid h-16 w-16 place-items-center rounded-xl border-2 border-navy-900 bg-white text-navy-900 shadow-[4px_4px_0_0_#111111]">{icon}</span>
    </div>
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("home");
  const ts = await getTranslations("services");
  const tr = await getTranslations();
  const { supabase, user } = await getSession();

  const today = new Date().toISOString().slice(0, 10);
  const [{ data: eventRows }, { data: spaceRows }, { data: influencerRows }, { count: events }, { count: spaces }, { count: influencers }] =
    await Promise.all([
      supabase
        .from("events")
        .select("id, title_en, title_ar, category, emirate, start_date, expected_attendance, cover_image_url, sponsorship_packages(price_aed)")
        .eq("status", "published")
        .gte("end_date", today)
        .order("start_date")
        .limit(FEATURED_PER_TAB),
      supabase.from("ad_spaces").select("*").eq("status", "published").order("created_at", { ascending: false }).limit(FEATURED_PER_TAB),
      supabase.from("influencers").select("*").eq("status", "published").order("created_at", { ascending: false }).limit(FEATURED_PER_TAB),
      supabase.from("events").select("id", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("ad_spaces").select("id", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("influencers").select("id", { count: "exact", head: true }).eq("status", "published"),
    ]);

  const loginForPrice = tr("spaces.loginForPrice");
  const eventCards: ListingCard[] = (eventRows ?? []).map((e, i) => {
    const prices = ((e.sponsorship_packages ?? []) as { price_aed: number | null }[]).map((p) => p.price_aed).filter((p): p is number => p !== null).map(Number);
    return {
      href: `/events/${e.id}`,
      image: e.cover_image_url,
      art: <PlaceholderArt hue={HUES[i % HUES.length]} icon={<IconCalendar />} />,
      chip: tr(`categories.${e.category}` as "categories.other"),
      title: pick(e, "title", locale),
      meta: `${tr(`emirates.${e.emirate as "Dubai"}`)} · ${formatDate(e.start_date, locale)}`,
      stat: e.expected_attendance ? tr("common.attendees", { count: formatNumber(e.expected_attendance, locale) }) : "",
      price: prices.length ? tr("common.from", { price: formatAed(Math.min(...prices), locale) }) : "",
    };
  });
  const spaceCards: ListingCard[] = ((spaceRows ?? []) as AdSpaceRow[]).map((s, i) => ({
    href: `/spaces/${s.id}`,
    image: s.cover_image_url,
    art: <PlaceholderArt hue={HUES[i % HUES.length]} icon={<IconBillboard />} />,
    chip: tr(`spaceTypes.${s.type}`),
    title: pick(s, "title", locale),
    meta: `${s.area ? `${s.area}, ` : ""}${tr(`emirates.${s.emirate as "Dubai"}`)}`,
    stat: s.daily_impressions ? tr("spaces.impressions", { count: formatNumber(s.daily_impressions, locale) }) : "",
    price: user ? tr("spaces.perWeek", { price: formatAed(s.price_per_week_aed, locale) }) : loginForPrice,
  }));
  const influencerCards: ListingCard[] = ((influencerRows ?? []) as InfluencerRow[]).map((inf, i) => {
    const from = lowestPrice(inf);
    return {
      href: `/influencers/${inf.id}`,
      image: inf.avatar_url,
      art: <PlaceholderArt hue={HUES[i % HUES.length]} icon={<IconStar />} />,
      chip: tr(`niches.${inf.niche}`),
      title: inf.name,
      meta: `${tr(`niches.${inf.niche}`)} · ${tr(`emirates.${inf.emirate as "Dubai"}`)}`,
      stat: followersOf(inf)
        .slice(0, 2)
        .map((r) => `${tr(`platforms.${r.platform}`)} ${formatCompact(r.count, locale)}`)
        .join(" · "),
      price: user ? (from !== null ? tr("common.from", { price: formatAed(from, locale) }) : "") : loginForPrice,
    };
  });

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
  const tabs: ListingTab[] = [
    { key: "events", label: t("featuredTabEvents"), icon: <IconCalendar />, count: events ?? 0, allHref: "/events", allLabel: t("featuredAllEvents"), cta: t("featuredCtaEvent"), emptyTitle: t("featuredEmptyEvents"), emptyBody: t("featuredEmptyEventsBody"), ownerHref: "/signup?role=organizer", ownerCta: t("ctaOrganizer"), items: eventCards },
    { key: "spaces", label: t("featuredTabSpaces"), icon: <IconBillboard />, count: spaces ?? 0, allHref: "/spaces", allLabel: t("featuredAllSpaces"), cta: t("featuredCtaSpace"), emptyTitle: t("featuredEmptySpaces"), emptyBody: t("featuredEmptySpacesBody"), ownerHref: "/signup?role=media_owner", ownerCta: t("spacesOwnerCta"), items: spaceCards },
    { key: "influencers", label: t("featuredTabInfluencers"), icon: <IconStar />, count: influencers ?? 0, allHref: "/influencers", allLabel: t("featuredAllInfluencers"), cta: t("featuredCtaInfluencer"), emptyTitle: t("featuredEmptyInfluencers"), emptyBody: t("featuredEmptyInfluencersBody"), ownerHref: "/signup?role=agency", ownerCta: t("influencersAgencyCta"), items: influencerCards },
  ];
  const firstWithListings = tabs.findIndex((tab) => tab.items.length > 0);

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

      {/* Featured listings: a few live listings per category, hidden until anything is published */}
      {firstWithListings >= 0 && (
        <FeaturedListings title={t("featuredTitle")} accent={t("featuredAccent")} body={t("featuredBody")} tabs={tabs} initial={firstWithListings} prevLabel={t("featuredPrev")} nextLabel={t("featuredNext")} />
      )}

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
