import { useTranslations } from "next-intl";
import { Notice, PageHeader } from "./ui";

export type LegalSection = { heading: string; body: string };

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  const t = useTranslations("legal");
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader title={title} label="[ LEGAL ]" />
      <Notice>{t("draftNote")}</Notice>
      <div className="mt-8 space-y-6">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="mb-2 font-[family-name:var(--font-display)] text-lg font-semibold uppercase">
              <span className="me-2 font-pixel text-sm">{String(i + 1).padStart(2, "0")}</span>
              {s.heading}
            </h2>
            <p className="whitespace-pre-line leading-relaxed text-navy-900">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
