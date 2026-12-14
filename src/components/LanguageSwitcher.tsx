"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const search = useSearchParams();
  const next = locale === "ar" ? "en" : "ar";
  const query = search.toString();
  return (
    <button
      type="button"
      onClick={() => router.replace(query ? `${pathname}?${query}` : pathname, { locale: next })}
      className="rounded-full border-2 border-navy-900 px-3 py-1 text-sm font-semibold text-navy-900 transition hover:bg-gold-100"
    >
      {t("language")}
    </button>
  );
}
