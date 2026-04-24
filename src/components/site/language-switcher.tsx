"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const t = useTranslations("LanguageSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      className="flex items-center gap-1.5 text-sm"
      role="group"
      aria-label={t("ariaLabel")}
    >
      {routing.locales.map((loc, idx) => (
        <span key={loc} className="contents">
          {idx > 0 && <span className="text-muted-foreground/50">/</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: loc })}
            className={cn(
              "uppercase font-medium tracking-wide transition-colors",
              loc === locale
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            aria-current={loc === locale ? "true" : undefined}
          >
            {loc}
          </button>
        </span>
      ))}
    </div>
  );
}
