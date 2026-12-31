import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { pick } from "@/lib/format";
import { buttonClass } from "@/components/ui";
import type { CSSProperties } from "react";
import { IconArrow, IconBillboard, IconCalendar, IconStar } from "@/components/Icons";
import { BillboardIllustration } from "@/components/ServiceIllustrations";
import { PixelCta, SectionHeading } from "@/components/PixelBlocks";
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
      {/* Hero: pixel layout. Framed yellow panel, company name on the left, stepped tagline on the right, smaller live billboard in the middle */}
      <section className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="hero-fit relative overflow-hidden rounded-[2rem] bg-gold-400 sm:rounded-[2.5rem]">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{ backgroundImage: "linear-gradient(#ffffff55 1px, transparent 1px), linear-gradient(90deg, #ffffff55 1px, transparent 1px)", backgroundSize: "32px 32px" }}
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-x-6 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:pb-[calc(var(--u)*7)] lg:pt-[calc(var(--u)*3)]">
            {/* company name: OMNI over PROMOTE, together on the left, the biggest thing in the hero */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
              <span className="font-pixel text-sm text-navy-800">[1/3]</span>
              <p dir="ltr" aria-label="OmniPromote" className="mt-3 select-none font-pixel text-[14vw] font-bold uppercase leading-[0.82] text-white lg:mt-[calc(var(--u)*1)] lg:text-[calc(var(--u)*7)] rtl:text-right">
                <span aria-hidden className="block">Omni</span>
                <span aria-hidden className="block">Promote</span>
              </p>
            </div>

            {/* tagline: same stepped lines, on the right and smaller than the name */}
            <div className="mt-8 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-[calc(var(--u)*1.75)] lg:self-start">
              <h1 className="font-[family-name:var(--font-display)] text-[2.4rem] font-semibold uppercase leading-[0.95] tracking-tight text-navy-900 sm:text-5xl lg:text-[calc(var(--u)*3.1)]">
                {headline.map((w, i) => (
                  <span key={i} className={`block ${["ps-[22%]", "", "ps-[12%]", ""][i % 4]}`}>
                    {i === 2 && <span className="me-3 inline-block h-2.5 w-2.5 translate-y-[-0.2em] bg-navy-900 align-middle" />}
                    {w}
                  </span>
                ))}
              </h1>
            </div>

            {/* subtitle + CTAs, right under the name */}
            <div className="mt-8 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-[calc(var(--u)*2.25)]">
              <p className="max-w-md text-base text-navy-800 lg:max-w-[calc(var(--u)*27)] lg:text-[calc(var(--u)*1)]">{t("subtitle")}</p>
              <div className="mt-6 lg:mt-[calc(var(--u)*1.5)] flex flex-wrap gap-3">
                <Link href="/events" className={`${buttonClass.dark} rounded-xl px-6 py-3 text-base lg:px-[calc(var(--u)*1.5)] lg:py-[calc(var(--u)*0.75)] lg:text-[calc(var(--u)*1)]`}>
                  {t("ctaSponsor")} <IconArrow />
                </Link>
                <Link href="/signup?role=organizer" className="inline-flex items-center rounded-xl border-2 border-navy-900 bg-white px-6 py-3 text-base font-semibold text-navy-900 lg:px-[calc(var(--u)*1.5)] lg:py-[calc(var(--u)*0.75)] lg:text-[calc(var(--u)*1)] transition hover:bg-gold-100">
                  {t("ctaOrganizer")}
                </Link>
              </div>
            </div>

            {/* centrepiece: a smaller live billboard screen in the middle, with pixel stickers floating around it */}
            <div className="relative z-10 mx-auto mt-12 w-full max-w-sm lg:col-span-4 lg:col-start-6 lg:row-start-2 lg:mt-[calc(var(--u)*2.25)] lg:max-w-[calc(var(--u)*21)]">
              <PixelMail className="px-bob absolute -end-2 -top-4 z-20 w-12 rotate-12 sm:w-14" />
              <PixelSmiley className="px-bob px-bob-2 absolute -start-4 top-8 z-20 w-10 -rotate-12" />
              <PixelHeart className="px-bob px-bob-3 absolute -bottom-2 end-8 z-20 w-9" />
              <PixelStar className="px-bob px-bob-2 absolute -start-2 bottom-14 z-20 w-9" />
              <div className="svc-tab svc-always -rotate-3 rounded-[1.75rem] border-[3px] border-navy-900 bg-white p-3 shadow-[10px_10px_0_0_#111111]" style={{ "--ac": "#ecd060", "--soft": "#ffffff", "--strong": "#ecd060" } as CSSProperties}>
                <div className="flex items-center gap-1.5 pb-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-navy-900" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-navy-900" />
                  <span className="ms-auto font-pixel text-[10px] text-navy-500">LIVE · DXB</span>
                </div>
                <div className="aspect-[400/260] rounded-2xl border-2 border-navy-900 bg-gold-100 p-2" dir="ltr">
                  <BillboardIllustration ads={[ts("illoAd1"), ts("illoAd2"), ts("illoAd3")]} />
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {channels.map((c) => (
                    <Link key={c.href} href={c.href} className="grid place-items-center rounded-xl border-2 border-navy-900 bg-gold-400 py-1.5 text-navy-900 transition hover:bg-gold-500" aria-label={c.title}>
                      {c.icon}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* "7 Emirates" note and side note: new spot, under the tagline on the right */}
            <div className="mt-12 lg:col-span-3 lg:col-start-10 lg:row-start-2 lg:mt-[calc(var(--u)*2.5)] lg:text-end">
              <div className="flex items-end gap-3 lg:justify-end">
                <PixelArrowUp className="mb-2 w-7 text-navy-900" />
                <span className="font-pixel text-7xl font-bold leading-none lg:text-[calc(var(--u)*4)] text-navy-900">7</span>
                <span className="pb-1 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase text-navy-800 lg:text-[calc(var(--u)*1.4)]">{t("heroStatLabel")}</span>
              </div>
              <p className="mt-3 text-sm text-navy-800 lg:ms-auto lg:max-w-[calc(var(--u)*15)] lg:text-[calc(var(--u)*0.875)]">{t("heroStatBody")}</p>
              <p className="mt-6 text-sm text-navy-800 lg:ms-auto lg:mt-[calc(var(--u)*1.5)] lg:max-w-[calc(var(--u)*15)] lg:text-[calc(var(--u)*0.875)]">{t("heroSideNote")}</p>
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

      {/* Channels: three framed cards with live counts */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index="02/06" title={t("servicesTitle")} accent={t("servicesAccent")} />
          <p className="max-w-sm text-sm text-navy-500">{t("servicesBody")}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {channels.map((c, i) => (
            <div key={c.href} className="px-lift group flex flex-col rounded-2xl border-2 border-navy-900 bg-white p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-16 w-16 place-items-center rounded-xl border-2 border-navy-900 bg-gold-500 text-navy-900">{c.icon}</span>
                <span className="font-pixel text-xs text-navy-900">[0{i + 1}/03]</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold uppercase">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm text-navy-500">{c.body}</p>
              <span className="mt-4 w-fit rounded-md border-2 border-navy-900 bg-gold-100 px-2 py-0.5 text-xs font-semibold">{t("liveCount", { count: c.count })}</span>
              <div className="mt-6 flex flex-wrap items-center gap-3">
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

      {/* Featured listings: numbered framed cards */}
      {featured.length > 0 && (
        <section className="border-y-2 border-navy-900 bg-gold-100 py-20">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeading index="03/06" title={`${t("featuredBold")} ${t("featuredLight")}`} />
            <div className="mt-12 space-y-6">
              {featured.map((f, i) => (
                <Link
                  key={f.href}
                  href={f.href}
                  className="px-lift group relative grid items-center gap-6 overflow-hidden rounded-2xl border-2 border-navy-900 bg-white p-5 text-navy-900 md:grid-cols-[18rem_1fr] md:p-6"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border-2 border-navy-900 bg-gold-500">
                    {f.image && <img src={f.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />}
                  </div>
                  <div className="pe-16">
                    <span className="rounded-md border-2 border-navy-900 bg-gold-500 px-2 py-0.5 text-xs font-semibold uppercase">{kindLabel[f.kind]}</span>
                    <h3 className="mt-3 text-2xl font-semibold uppercase">{f.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm text-navy-500">{f.body}</p>
                    <span className={`${buttonClass.dark} mt-5`}>
                      {t("viewDetails")} <IconArrow />
                    </span>
                  </div>
                  <span className="absolute end-6 top-4 font-pixel text-5xl font-bold text-navy-900">0{i + 1}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading index="04/06" title={t("howTitle")} />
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
            <SectionHeading index="05/06" title={t("faqTitle")} accent={t("faqAccent")} />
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
