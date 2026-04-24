import { useTranslations } from "next-intl";

export default function WorkPage() {
  const t = useTranslations("Work");
  const tCases = useTranslations("Cases");

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl space-y-12">
        <header className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {([1, 2, 3] as const).map((n) => (
            <article
              key={n}
              className="space-y-3 p-6 rounded-xl border border-border/40 bg-card hover:border-brand/30 transition-colors"
            >
              <p className="text-xs font-medium text-brand uppercase tracking-wide">
                {tCases(`case${n}.type`)}
              </p>
              <h2 className="text-xl font-semibold tracking-tight">
                {tCases(`case${n}.client`)}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {tCases(`case${n}.summary`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
