import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/brand/wordmark";

export function SiteFooter() {
  const tCta = useTranslations("FinalCta");
  const tFooter = useTranslations("Footer");

  return (
    <footer className="border-t border-border/40 mt-24">
      <section className="mx-auto max-w-6xl px-6 py-20 text-center space-y-6">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-balance">
          {tCta("title")}
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          {tCta("subtitle")}
        </p>
        <div className="pt-2">
          <Button asChild size="lg">
            <Link href="/contact">{tCta("button")}</Link>
          </Button>
        </div>
      </section>

      <div className="border-t border-border/40">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="space-y-2">
            <Link href="/" className="inline-block">
              <Wordmark size="md" />
            </Link>
            <p className="text-sm text-muted-foreground">{tFooter("tagline")}</p>
          </div>
          <div className="text-sm space-y-1 md:text-right">
            <div className="text-muted-foreground uppercase tracking-wide text-xs">
              {tFooter("contactLabel")}
            </div>
            <div>
              <a
                href={`mailto:${tFooter("email")}`}
                className="font-medium hover:text-brand transition-colors"
              >
                {tFooter("email")}
              </a>
            </div>
            <div className="text-muted-foreground">
              KakaoTalk · {tFooter("kakao")}
            </div>
          </div>
        </div>
        <div className="border-t border-border/40">
          <div className="mx-auto max-w-6xl px-6 py-4 text-xs text-muted-foreground text-center">
            {tFooter("copyright")}
          </div>
        </div>
      </div>
    </footer>
  );
}
