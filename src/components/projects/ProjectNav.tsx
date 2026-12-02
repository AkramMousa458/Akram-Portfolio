"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectMeta } from "@/data/projects";
import { useI18n } from "@/i18n/provider";

type ProjectNavProps = {
  prev?: ProjectMeta;
  next?: ProjectMeta;
};

export function ProjectNav({ prev, next }: ProjectNavProps) {
  const { locale, dictionary, dir } = useI18n();
  const t = dictionary.projects;
  const PrevIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
      {prev ? (
        <Link
          href={`/${locale}/projects/${prev.slug}`}
          className="group rounded-2xl border border-border bg-background-elevated/60 p-5 transition-colors hover:border-accent/40"
        >
          <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-foreground-subtle">
            <PrevIcon className="h-3.5 w-3.5" />
            {t.previous}
          </p>
          <p className="text-lg font-medium text-white group-hover:text-accent">
            {dictionary.projects.items[prev.slug as keyof typeof dictionary.projects.items]
              ?.name ?? prev.slug}
          </p>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/${locale}/projects/${next.slug}`}
          className="group rounded-2xl border border-border bg-background-elevated/60 p-5 text-end transition-colors hover:border-accent/40"
        >
          <p className="mb-2 flex items-center justify-end gap-2 text-xs uppercase tracking-[0.18em] text-foreground-subtle">
            {t.next}
            <NextIcon className="h-3.5 w-3.5" />
          </p>
          <p className="text-lg font-medium text-white group-hover:text-accent">
            {dictionary.projects.items[next.slug as keyof typeof dictionary.projects.items]
              ?.name ?? next.slug}
          </p>
        </Link>
      ) : null}
    </div>
  );
}
