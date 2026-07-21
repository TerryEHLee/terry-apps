import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCase, getAllCaseSlugs } from "@/content/cases";
import { localizeCase, type CaseLocale } from "@/content/cases/types";
import { CaseImage } from "@/components/case/case-image";
import { CaseCta } from "@/components/case/case-cta";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return getAllCaseSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getCase(slug);
  if (!study) return {};
  const c = localizeCase(study, locale as CaseLocale);
  return { title: c.client, description: c.summary };
}

export default async function CaseDetailPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const study = getCase(slug);
  if (!study) notFound();

  const t = await getTranslations("CaseStudy");
  const tCta = await getTranslations("CaseCta");
  const c = localizeCase(study, locale as CaseLocale);

  return (
    <>
      <article>
        {/* Hero */}
        <section className="px-6 pt-12 pb-16 md:pt-16 md:pb-20">
          <div className="mx-auto max-w-3xl space-y-6">
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-brand"
            >
              ← {t("backToWork")}
            </Link>
            <p className="text-sm font-medium uppercase tracking-wide text-brand">
              {study.typeLabel[locale as CaseLocale]}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
              {c.client}
            </h1>
            <p className="text-lg text-muted-foreground text-balance md:text-xl">
              {c.tagline}
            </p>

            <dl className="grid grid-cols-1 gap-6 border-t border-border/40 pt-6 sm:grid-cols-3">
              <div className="space-y-1">
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  {t("roleLabel")}
                </dt>
                <dd className="text-sm font-medium">{c.role.join(" · ")}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  {t("periodLabel")}
                </dt>
                <dd className="text-sm font-medium">{c.period}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  {t("stackLabel")}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {c.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {c.liveUrl ? (
              <a
                href={c.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
              >
                {t("liveLabel")} ↗
              </a>
            ) : null}
          </div>
        </section>

        {/* Service intro */}
        {c.service ? (
          <section className="px-6 pb-4">
            <div className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-border/40 bg-card p-6 md:p-8">
              <p className="text-sm font-medium uppercase tracking-wide text-brand">
                {t("serviceLabel")}
              </p>
              <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
                {c.service.heading}
              </h2>
              <div className="space-y-3">
                {c.service.body.map((p, i) => (
                  <p key={i} className="leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Metrics */}
        <section className="border-y border-border/40 bg-muted/30 px-6 py-12 mt-12">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
            {c.metrics.map((m) => (
              <div key={m.label} className="space-y-1 text-center">
                <p
                  className={
                    m.placeholder
                      ? "text-2xl font-bold tracking-tight text-muted-foreground/60 md:text-3xl"
                      : "text-2xl font-bold tracking-tight text-brand md:text-3xl"
                  }
                >
                  {m.value}
                </p>
                <p className="text-xs text-muted-foreground">{m.label}</p>
                {m.placeholder ? (
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground/60">
                    {t("metricPending")}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* Problem */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-wide text-brand">
              {t("problemLabel")}
            </p>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              {c.problem.heading}
            </h2>
            <div className="space-y-4 pt-2">
              {c.problem.body.map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="border-t border-border/40 bg-muted/30 px-6 py-16 md:py-20">
          <div className="mx-auto max-w-3xl space-y-10">
            <p className="text-sm font-medium uppercase tracking-wide text-brand">
              {t("approachLabel")}
            </p>
            <div className="space-y-10">
              {c.approach.map((beat, i) => (
                <div key={i} className="flex gap-5">
                  <span className="shrink-0 text-2xl font-bold tabular-nums text-brand/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {beat.heading}
                    </h3>
                    {beat.body.map((p, j) => (
                      <p
                        key={j}
                        className="leading-relaxed text-muted-foreground"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Screens */}
        {c.gallery.length > 0 ? (
          <section className="px-6 py-16 md:py-20">
            <div className="mx-auto max-w-5xl space-y-8">
              <p className="text-sm font-medium uppercase tracking-wide text-brand">
                {t("solutionLabel")}
              </p>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {c.gallery.map((img) => (
                  <CaseImage
                    key={img.src}
                    image={img}
                    pendingLabel={t("imagePending")}
                  />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>

      <CaseCta
        title={tCta("title")}
        body={tCta("body")}
        button={tCta("button")}
      />
    </>
  );
}
