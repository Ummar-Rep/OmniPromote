import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getSession } from "@/lib/auth";
import { signOut } from "@/app/[locale]/(auth)/actions";
import { LanguageSwitcher } from "./LanguageSwitcher";

export async function Header() {
  const t = await getTranslations("nav");
  const { profile } = await getSession();

  return (
    <header className="no-print sticky top-0 z-40 border-b-2 border-navy-900 bg-white/90 text-navy-900 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" dir="ltr" className="flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-black tracking-tight">
          <svg viewBox="0 0 5 5" className="h-7 w-7" shapeRendering="crispEdges" aria-hidden>
            {[[1,0],[2,0],[3,0],[0,1],[2,1],[4,1],[0,2],[1,2],[3,2],[4,2],[0,3],[2,3],[4,3],[1,4],[2,4],[3,4]].map(([x, y]) => (
              <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" fill={(x + y) % 2 ? "#111111" : "#ecd060"} />
            ))}
          </svg>
          <span>omnipromote</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-sm sm:gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-navy-50 p-1">
            <Link href="/" className="rounded-lg px-3 py-1.5 hover:bg-white">
              {t("home")}
            </Link>
            <Link href="/about" className="rounded-lg px-3 py-1.5 hover:bg-white">
              {t("about")}
            </Link>
            <Link href="/services" className="rounded-lg px-3 py-1.5 hover:bg-white">
              {t("services")}
            </Link>
          </div>
          {profile ? (
            <>
              <Link href="/dashboard" className="rounded-lg px-3 py-1.5 hover:bg-gold-100">
                {t("dashboard")}
              </Link>
              {profile.role === "admin" && (
                <Link href="/admin" className="rounded-lg px-3 py-1.5 font-semibold underline decoration-gold-500 decoration-2 underline-offset-4 hover:bg-gold-100">
                  {t("admin")}
                </Link>
              )}
              {["organizer", "media_owner", "agency"].includes(profile.role) && (
                <Link href="/payouts" className="rounded-lg px-3 py-1.5 hover:bg-gold-100">
                  {t("payouts")}
                </Link>
              )}
              <Link href="/profile" className="rounded-lg px-3 py-1.5 hover:bg-gold-100">
                {t("profile")}
              </Link>
              <form action={signOut}>
                <button className="rounded-lg px-3 py-1.5 text-navy-500 hover:bg-gold-100">{t("logout")}</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-lg px-3 py-1.5 hover:bg-gold-100">
                {t("login")}
              </Link>
              <Link
                href="/signup"
                className="rounded-xl border-2 border-navy-900 bg-gold-500 px-4 py-1.5 font-semibold text-navy-900 shadow-[3px_3px_0_0_#111111] transition hover:-translate-y-0.5"
              >
                {t("signup")}
              </Link>
            </>
          )}
          <Suspense>
            <LanguageSwitcher />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
