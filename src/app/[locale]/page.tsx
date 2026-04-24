import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/brand/wordmark";

export default function HomePage() {
  const t = useTranslations("Hero");

  return (
    <main className="min-h-screen flex flex-col px-6">
      <header className="py-6">
        <Link href="/" className="inline-block">
          <Wordmark size="md" />
        </Link>
      </header>

      <section className="flex-1 flex items-center justify-center">
        <div className="max-w-3xl text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            {t("headline")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance">
            {t("subheadline")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button asChild size="lg">
              <Link href="/contact">{t("ctaPrimary")}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/work">{t("ctaSecondary")}</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground pt-4">
            {t("responseSla")}
          </p>
        </div>
      </section>
    </main>
  );
}
