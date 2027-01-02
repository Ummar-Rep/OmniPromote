import type { ReactNode } from "react";

/* Section heading in the pixel layout: optional [02/05] counter + uppercase display title. */
export function SectionHeading({ index, title, accent, center = false, light = false }: { index?: string; title: string; accent?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      {index && <span className={`font-pixel text-sm ${light ? "text-gold-500" : "text-navy-900"}`}>[{index}]</span>}
      <h2 className={`${index ? "mt-2 " : ""}font-[family-name:var(--font-display)] text-3xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-5xl ${light ? "text-white" : "text-navy-900"}`}>
        {title} {accent && <span className="bg-gold-500 px-2 text-navy-900">{accent}</span>}
      </h2>
    </div>
  );
}

/* Framed yellow call-to-action panel with a giant white pixel word. */
export function PixelCta({ title, body, word, children }: { title: string; body: string; word: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-2 pt-20 sm:px-3">
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-navy-900 bg-gold-500 sm:rounded-[2.5rem]">
        <div className="px-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative grid gap-8 px-6 pb-4 pt-12 sm:px-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-navy-900 sm:text-6xl">{title}</h2>
            <p className="mt-4 max-w-lg text-navy-900">{body}</p>
            <div className="mt-8 flex flex-wrap gap-3">{children}</div>
          </div>
          <div aria-hidden dir="ltr" className="pointer-events-none select-none text-end font-pixel text-[22vw] font-bold uppercase leading-[0.8] text-white lg:text-[10rem]">
            {word}
          </div>
        </div>
      </div>
    </section>
  );
}
