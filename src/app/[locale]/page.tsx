import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function HomePage() {
  const tHero = useTranslations("Hero");
  const tDiff = useTranslations("Differentiator");
  const tServices = useTranslations("Services");
  const tCases = useTranslations("Cases");

  return (
    <>
      <section className="px-6 py-20 md:py-32">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            {tHero("headline")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance">
            {tHero("subheadline")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button asChild size="lg">
              <Link href="/contact">{tHero("ctaPrimary")}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/work">{tHero("ctaSecondary")}</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground pt-4">
            {tHero("responseSla")}
          </p>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 border-t border-border/40">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-brand uppercase tracking-wide">
              {tDiff("eyebrow")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
              {tDiff("title")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {([1, 2, 3] as const).map((n) => (
              <div
                key={n}
                className="space-y-3 p-6 rounded-xl border border-border/40 bg-card"
              >
                <h3 className="text-xl font-semibold tracking-tight">
                  {tDiff(`card${n}.title`)}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {tDiff(`card${n}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 border-t border-border/40 bg-muted/30">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-brand uppercase tracking-wide">
              {tServices("eyebrow")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
              {tServices("title")}
            </h2>
            <p className="text-lg text-muted-foreground">
              {tServices("subtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {([1, 2, 3, 4, 5] as const).map((n) => (
              <div
                key={n}
                className="space-y-3 p-6 rounded-xl border border-border/40 bg-card"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {tServices(`card${n}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {tServices(`card${n}.description`)}
                </p>
                <p className="text-xs text-brand font-medium pt-1">
                  → {tServices(`card${n}.recommended`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 border-t border-border/40">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-brand uppercase tracking-wide">
                {tCases("eyebrow")}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                {tCases("title")}
              </h2>
            </div>
            <Link
              href="/work"
              className="text-sm font-medium hover:text-brand transition-colors hidden md:inline-flex items-center gap-1"
            >
              {tCases("viewAll")} →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {([1, 2, 3] as const).map((n) => (
              <div
                key={n}
                className="space-y-3 p-6 rounded-xl border border-border/40 bg-card hover:border-brand/30 transition-colors"
              >
                <p className="text-xs font-medium text-brand uppercase tracking-wide">
                  {tCases(`case${n}.type`)}
                </p>
                <h3 className="text-xl font-semibold tracking-tight">
                  {tCases(`case${n}.client`)}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {tCases(`case${n}.summary`)}
                </p>
              </div>
            ))}
          </div>
          <div className="md:hidden text-center pt-2">
            <Link
              href="/work"
              className="text-sm font-medium hover:text-brand transition-colors inline-flex items-center gap-1"
            >
              {tCases("viewAll")} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
