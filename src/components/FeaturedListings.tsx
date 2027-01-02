"use client";

import { useRef, useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "./ui";
import { IconArrow } from "./Icons";

export type ListingCard = {
  href: string;
  image: string | null;
  chip: string;
  title: string;
  meta: string;
  stat: string;
  price: string;
  art?: ReactNode;
};

export type ListingTab = {
  key: string;
  label: string;
  icon: ReactNode;
  count: number;
  allHref: string;
  allLabel: string;
  cta: string;
  emptyTitle: string;
  emptyBody: string;
  ownerHref: string;
  ownerCta: string;
  items: ListingCard[];
};

/* Featured listings: one tab per category, each a swipeable row of equal-height cards. */
export function FeaturedListings({ title, accent, body, tabs, initial = 0, prevLabel, nextLabel }: { title: string; accent: string; body: string; tabs: ListingTab[]; initial?: number; prevLabel: string; nextLabel: string }) {
  const [active, setActive] = useState(initial);
  const rail = useRef<HTMLDivElement>(null);
  const tab = tabs[active];
  const scroll = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * rtl * el.clientWidth * 0.9, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase leading-[0.95] tracking-tight text-navy-900 sm:text-5xl">
          {title} <span className="bg-gold-500 px-2">{accent}</span>
        </h2>
        <p className="max-w-sm text-sm text-navy-500">{body}</p>
      </div>

      {/* tabs + controls */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" className="flex max-w-full gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-2 rounded-2xl border-2 border-navy-900 bg-white p-1.5">
          {tabs.map((t, i) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition sm:px-4 ${i === active ? "bg-navy-900 text-white" : "text-navy-900 hover:bg-gold-100"}`}
            >
              <span className="[&_svg]:h-4 [&_svg]:w-4">{t.icon}</span>
              {t.label}
              <span className={`rounded-md px-1.5 font-pixel text-[11px] ${i === active ? "bg-gold-500 text-navy-900" : "bg-gold-100"}`}>{t.count}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link href={tab.allHref} className="me-2 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-4 underline-offset-4">
            {tab.allLabel}
          </Link>
          {tab.items.length > 0 && (
            <div className="hidden items-center gap-2 sm:flex">
              <button onClick={() => scroll(-1)} aria-label={prevLabel} className="grid h-10 w-10 place-items-center rounded-xl border-2 border-navy-900 bg-white transition hover:bg-gold-100">
                <span className="rotate-180"><IconArrow /></span>
              </button>
              <button onClick={() => scroll(1)} aria-label={nextLabel} className="grid h-10 w-10 place-items-center rounded-xl border-2 border-navy-900 bg-gold-500 shadow-[3px_3px_0_0_#111111] transition hover:-translate-y-0.5">
                <IconArrow />
              </button>
            </div>
          )}
        </div>
      </div>

      {tab.items.length > 0 ? (
        <div ref={rail} className="-mx-4 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none]">
          {tab.items.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="px-lift group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border-2 border-navy-900 bg-white sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-5rem)/4.35)]"
            >
              <div className="relative aspect-[4/3] border-b-2 border-navy-900 bg-gold-100">
                {c.image ? <img src={c.image} alt="" className="h-full w-full object-cover" loading="lazy" /> : c.art}
                <span className="absolute start-3 top-3 rounded-md border-2 border-navy-900 bg-white px-2 py-0.5 text-xs font-semibold text-navy-900">{c.chip}</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-2 min-h-[2.75rem] font-semibold leading-snug text-navy-900">{c.title}</h3>
                <p className="mt-1 truncate text-sm text-navy-500">{c.meta}</p>
                <p className="mt-1 min-h-5 truncate text-sm text-navy-500">{c.stat}</p>
                <div className="mt-auto pt-4">
                  <p className="min-h-5 truncate text-sm font-semibold text-navy-900">{c.price}</p>
                  <span className={`${buttonClass.dark} mt-3 w-full`}>
                    {tab.cta} <IconArrow />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-6 grid items-center gap-6 rounded-2xl border-2 border-dashed border-navy-900 bg-gold-100 p-8 md:grid-cols-[auto_1fr_auto]">
          <span className="grid h-16 w-16 place-items-center rounded-xl border-2 border-navy-900 bg-gold-500 text-navy-900">{tab.icon}</span>
          <div>
            <h3 className="text-xl font-semibold uppercase text-navy-900">{tab.emptyTitle}</h3>
            <p className="mt-2 max-w-xl text-sm text-navy-500">{tab.emptyBody}</p>
          </div>
          <Link href={tab.ownerHref} className={buttonClass.primary}>
            {tab.ownerCta} <IconArrow />
          </Link>
        </div>
      )}
    </section>
  );
}
