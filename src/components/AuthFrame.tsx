import type { ReactNode } from "react";
import { PixelHeart, PixelMail, PixelSmiley, PixelStar } from "./PixelArt";

/* Login and signup sit on a framed yellow panel, like the home hero. */
export function AuthFrame({ label, title, wide = false, children }: { label: string; title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-gold-500 px-4 py-14 sm:rounded-[2.5rem]">
        <div className="px-grid pointer-events-none absolute inset-0 opacity-50" />
        <div aria-hidden dir="ltr" className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-pixel text-[18vw] font-bold uppercase leading-[0.8] text-white lg:text-[12rem]">
          Hello
        </div>
        <div className={`relative mx-auto ${wide ? "max-w-lg" : "max-w-md"}`}>
          <PixelMail className="px-bob absolute -end-6 -top-6 z-10 w-14 rotate-12" />
          <PixelSmiley className="px-bob px-bob-2 absolute -start-6 top-16 z-10 w-11 -rotate-12" />
          <PixelStar className="px-bob px-bob-3 absolute -bottom-5 -end-4 z-10 w-10" />
          <PixelHeart className="px-bob px-bob-2 absolute -bottom-4 start-10 z-10 w-9" />
          <div className="px-shadow-lg rounded-[1.75rem] border-2 border-navy-900 bg-white p-6 sm:p-8">
            <span className="font-pixel text-xs text-navy-900">{label}</span>
            <h1 className="mb-6 mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase leading-none text-navy-900">{title}</h1>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
