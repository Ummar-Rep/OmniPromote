import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations("footer");
  const links = [
    { href: "/about", label: t("about") },
    { href: "/services", label: t("services") },
    { href: "/events", label: t("events") },
    { href: "/spaces", label: t("spaces") },
    { href: "/influencers", label: t("influencers") },
    { href: "/terms", label: t("terms") },
    { href: "/privacy", label: t("privacy") },
  ] as const;
  return (
    <footer className="no-print mt-20 px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-navy-900 bg-gold-500 text-navy-900 sm:rounded-[2.5rem]">
        <div className="px-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-8 px-6 pt-10 sm:px-10">
          <div className="max-w-xs">
            <span className="font-pixel text-xs text-navy-900">[ OMNIPROMOTE ]</span>
            <p className="mt-3 text-sm text-navy-900">{t("tagline")}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="font-medium text-navy-900 decoration-2 underline-offset-4 hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div aria-hidden dir="ltr" className="pointer-events-none relative mt-6 select-none overflow-hidden whitespace-nowrap px-4 text-center font-pixel text-[10.5vw] font-bold uppercase leading-[0.85] text-white lg:text-[8.6rem]">
          OmniPromote
        </div>
        <p className="relative px-6 pb-5 pt-3 text-center text-xs text-navy-900 sm:px-10">
          © {new Date().getFullYear()} OmniPromote · {t("rights")}
        </p>
      </div>
    </footer>
  );
}
