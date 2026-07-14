import { useTranslations } from "next-intl";

export default function ServicesPage() {
  const tPage = useTranslations("ServicesPage");
  const t = useTranslations("Services");

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl space-y-16">
        <header className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {tPage("title")}
          </h1>
          <p className="text-lg text-muted-foreground">{tPage("subtitle")}</p>
        </header>

        <div className="space-y-4">
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <article
              key={n}
              className="grid md:grid-cols-3 gap-6 p-6 md:p-8 rounded-xl border border-border/40 bg-card"
            >
              <div className="md:col-span-1 space-y-2">
                <h2 className="text-xl font-semibold tracking-tight">
                  {t(`card${n}.title`)}
                </h2>
                <p className="text-sm text-brand font-medium">
                  → {t(`card${n}.recommended`)}
                </p>
              </div>
              <p className="md:col-span-2 text-muted-foreground leading-relaxed">
                {t(`card${n}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
