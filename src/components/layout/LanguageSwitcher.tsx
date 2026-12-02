"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale } = useI18n();
  const pathname = usePathname();

  const switchTo = (nextLocale: Locale) => {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-background/60 p-1 text-xs",
        className,
      )}
    >
      {(["en", "ar"] as Locale[]).map((item) => (
        <Link
          key={item}
          href={switchTo(item)}
          className={cn(
            "rounded-full px-3 py-1.5 font-medium transition-colors",
            locale === item
              ? "bg-accent text-background"
              : "text-foreground-muted hover:text-white",
          )}
          hrefLang={item}
        >
          {localeNames[item]}
        </Link>
      ))}
    </div>
  );
}
