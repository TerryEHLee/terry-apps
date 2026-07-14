import { useTranslations } from "next-intl";

export default function AboutPage() {
  const t = useTranslations("About");

  return (
    <article className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl space-y-12">
        <header className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="text-2xl text-muted-foreground">{t("intro")}</p>
        </header>

        <section className="space-y-4">
          <h2 className="text-sm font-medium tracking-wide uppercase text-brand">
            {t("nameStoryTitle")}
          </h2>
          <p className="text-lg leading-relaxed">{t("nameStory")}</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-medium tracking-wide uppercase text-brand">
            {t("bodyTitle")}
          </h2>
          <p className="text-lg leading-relaxed">{t("body")}</p>
        </section>
      </div>
    </article>
  );
}
