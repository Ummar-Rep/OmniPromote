import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { pick } from "@/lib/format";
import { buttonClass } from "@/components/ui";
import { IconArrow, IconBillboard, IconCalendar, IconStar } from "@/components/Icons";

type Featured = { kind: "event" | "space" | "influencer"; href: string; title: string; body: string; image: string | null };

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("home");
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
  const faqs = [1, 2, 3, 4, 5].map((n) => ({ q: t(`faq${n}q` as "faq1q"), a: t(`faq${n}a` as "faq1a") }));
  const kindLabel = { event: t("typeEvent"), space: t("typeSpace"), influencer: t("typeInfluencer") };

  return (
    <>
      {/* Hero: yellow, stacked type, white blob holding the three channels */}
      <section className="relative overflow-hidden bg-gold-400">
        <div className="blob pointer-events-none absolute -start-24 top-24 h-72 w-72 bg-gold-300/70" />
        <div aria-hidden dir="ltr" className="pointer-events-none absolute inset-x-0 bottom-6 select-none font-pixel font-bold uppercase leading-[0.8] text-white">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-[18vw] lg:text-[11.5rem]">Omni</div>
            <div className="-mt-[2vw] text-end text-[18vw] lg:-mt-6 lg:text-[11.5rem]">Promote</div>
          </div>
        </div>
        <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-4 pb-[34vw] pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-80 lg:pt-20">
          <div>
            <p className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.35em] text-navy-900"><span className="font-pixel tracking-normal">[1/3]</span> {t("heroEyebrow")}</p>
            <h1 className="mt-5 text-5xl font-black uppercase leading-[0.95] text-navy-900 sm:text-7xl">{t("title")}</h1>
            <p className="mt-6 max-w-xl text-lg text-navy-800">{t("subtitle")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className={`${buttonClass.dark} px-6 py-3 text-base`}>
                {t("ctaSponsor")} <IconArrow />
              </Link>
              <Link href="/signup?role=organizer" className={`${buttonClass.secondary} bg-transparent px-6 py-3 text-base`}>
                {t("ctaOrganizer")}
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="blob absolute inset-0 bg-white shadow-[0_30px_60px_-30px_rgba(17,17,17,0.25)]" />
            <div className="relative flex h-full flex-col justify-center gap-4 p-10">
              {channels.map((c, i) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className={`flex items-center gap-4 rounded-3xl border border-gold-300 bg-gold-100 p-4 transition hover:-translate-y-0.5 ${i === 1 ? "ms-8" : i === 2 ? "ms-3" : ""}`}
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-900">{c.icon}</span>
                  <span className="text-sm font-bold leading-snug text-navy-900">{c.title}</span>
                </Link>
              ))}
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
