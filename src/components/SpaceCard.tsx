import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatAed, formatNumber, pick } from "@/lib/format";
import type { AdSpaceRow } from "@/lib/types";
import { Badge } from "./ui";

export function SpaceCard({ space, showPrice }: { space: AdSpaceRow; showPrice: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <Link
      href={`/spaces/${space.id}`}
      className="group flex flex-col overflow-hidden px-lift rounded-2xl border-2 border-navy-900 bg-white"
    >
      <div className="relative aspect-[16/9] border-b-2 border-navy-900 bg-gold-100">
        {space.cover_image_url && (
          <img src={space.cover_image_url} alt="" className="h-full w-full object-cover" loading="lazy" />
        )}
        <span className="absolute start-3 top-3 rounded-md border-2 border-navy-900 bg-gold-500 px-2 py-0.5 text-xs font-semibold text-navy-900">
          {t(`spaceTypes.${space.type}`)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-semibold leading-snug text-navy-900 group-hover:text-navy-700">{pick(space, "title", locale)}</h3>
        <p className="text-sm text-navy-500">
          {space.area ? `${space.area}, ` : ""}
          {t(`emirates.${space.emirate as "Dubai"}`)}
        </p>
        {space.daily_impressions ? (
          <p className="text-sm text-navy-500">
            {t("spaces.impressions", { count: formatNumber(space.daily_impressions, locale) })}
          </p>
        ) : null}
        <div className="mt-auto flex items-center justify-between pt-2">
          {showPrice ? (
            <span className="text-sm font-semibold text-navy-900">
              {t("spaces.perWeek", { price: formatAed(space.price_per_week_aed, locale) })}
            </span>
          ) : (
            <span className="text-xs text-navy-500">{t("spaces.loginForPrice")}</span>
          )}
          {space.is_digital && <Badge tone="blue">{t("spaces.digital")}</Badge>}
        </div>
      </div>
    </Link>
  );
}
