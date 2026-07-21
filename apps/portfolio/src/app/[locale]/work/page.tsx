import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getAllCases } from "@/content/cases";
import { localizeCase, type CaseLocale } from "@/content/cases/types";
import { CaseImage } from "@/components/case/case-image";
import { CaseCta } from "@/components/case/case-cta";

export default function WorkPage() {
  const t = useTranslations("Work");
  const tCase = useTranslations("CaseStudy");
  const tCta = useTranslations("CaseCta");
  const locale = useLocale() as CaseLocale;
  const cases = getAllCases();

  return (
    <>
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-14">
          <header className="space-y-4 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t("title")}
            </h1>
            <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
          </header>

          <div className="space-y-10">
            {cases.map((study) => {
              const c = localizeCase(study, locale);
              return (
                <Link
                  key={study.slug}
                  href={`/work/${study.slug}`}
                  className="group grid grid-cols-1 gap-6 rounded-2xl border border-border/40 bg-card p-6 transition-colors hover:border-brand/40 md:grid-cols-2 md:gap-8 md:p-8"
                >
                  <CaseImage
                    image={study.cover}
                    pendingLabel={tCase("imagePending")}
                    priority
                  />
                  <div className="flex flex-col justify-center space-y-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-brand">
                      {study.typeLabel[locale]}
                    </p>
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {c.client}
                    </h2>
                    <p className="leading-relaxed text-muted-foreground">
                      {c.summary}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                      {c.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <p className="text-xl font-bold tracking-tight">
                            {m.value}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 pt-1 text-sm font-medium text-brand">
                      {tCase("solutionLabel")}
                      <span
                        aria-hidden
                        className="transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="text-sm text-muted-foreground">{t("morePending")}</p>
        </div>
      </section>

      <CaseCta
        title={tCta("title")}
        body={tCta("body")}
        button={tCta("button")}
      />
    </>
  );
}
