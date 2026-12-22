import type { ReactNode } from "react";

/*
 * The framed yellow hero from the home page, reusable on inner pages:
 * pixel counter, staggered uppercase headline, intro, optional right-hand slot,
 * and a giant white pixel word along the bottom.
 */
export function PixelHero({
  label,
  title,
  intro,
  word,
  aside,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  word: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const words = title.split(" ");
  // two or three words per line, alternating indents like the home hero
  const lines: string[] = [];
  for (let i = 0; i < words.length; ) {
    const take = lines.length % 2 === 0 ? 2 : 3;
    lines.push(words.slice(i, i + take).join(" "));
    i += take;
  }
  return (
    <section className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-gold-500 sm:rounded-[2.5rem]">
        <div className="px-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-6 pt-10 sm:px-8 lg:grid-cols-12 lg:pt-14">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
            <span className="font-pixel text-sm text-navy-900">{label}</span>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[2.4rem] font-semibold uppercase leading-[0.95] tracking-tight text-navy-900 sm:text-6xl">
              {lines.map((l, i) => (
                <span key={i} className={`block ${["", "ps-[10%]", "ps-[4%]", "ps-[14%]"][i % 4]}`}>
                  {i === 1 && <span className="me-3 inline-block h-2.5 w-2.5 translate-y-[-0.2em] bg-navy-900 align-middle" />}
                  {l}
                </span>
              ))}
            </h1>
            {intro && <p className="mt-6 max-w-xl text-base text-navy-900 sm:text-lg">{intro}</p>}
            {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5 lg:self-center">{aside}</div>}
        </div>
        <div aria-hidden dir="ltr" className="pointer-events-none relative select-none px-5 text-end font-pixel text-[16vw] font-bold uppercase leading-[0.8] text-white sm:px-8 lg:text-[9rem]">
          {word}
        </div>
      </div>
    </section>
  );
}
