"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/i18n/provider";

export default function NotFound() {
  const { locale, dictionary } = useI18n();
  const t = dictionary.notFound;

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-white">{t.title}</h1>
      <p className="mt-4 max-w-md text-foreground-muted">{t.description}</p>
      <Button href={`/${locale}`} className="mt-8">
        {t.backHome}
      </Button>
      <Link
        href={`/${locale}/#projects`}
        className="mt-4 text-sm text-foreground-muted hover:text-accent"
      >
        {t.browseProjects}
      </Link>
    </div>
  );
}
