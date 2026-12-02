"use client";

import Link from "next/link";
import { profile, socialLinks } from "@/data/profile";
import { useI18n } from "@/i18n/provider";

export function Footer() {
  const { locale, dictionary } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background-elevated">
      <div className="container-wide section-padding flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-sm tracking-[0.18em] text-white">AKRAM MOUSA</p>
          <p className="mt-2 text-sm text-foreground-muted">
            {dictionary.hero.title} · {dictionary.hero.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-foreground-muted">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <Link
            href={`/${locale}/#projects`}
            className="transition-colors hover:text-accent"
          >
            {dictionary.footer.projects}
          </Link>
        </div>

        <p className="text-sm text-foreground-subtle">
          © {year} {profile.name}. {dictionary.footer.crafted}
        </p>
      </div>
    </footer>
  );
}
