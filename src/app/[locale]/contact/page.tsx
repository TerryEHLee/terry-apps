import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("Contact");
  const tFooter = useTranslations("Footer");

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-2xl space-y-10">
        <header className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
        </header>

        <div className="rounded-xl border border-border/40 bg-card p-8 space-y-8">
          <p className="text-sm text-muted-foreground">{t("formNote")}</p>

          <div className="space-y-5 pt-2">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Email
              </p>
              <a
                href={`mailto:${tFooter("email")}`}
                className="text-lg font-medium hover:text-brand transition-colors"
              >
                {tFooter("email")}
              </a>
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                KakaoTalk
              </p>
              <p className="text-lg font-medium">{tFooter("kakao")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
