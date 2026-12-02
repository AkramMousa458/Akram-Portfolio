"use client";

import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/i18n/provider";

export function Contact() {
  const { dictionary } = useI18n();
  const t = dictionary.contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-radial-green opacity-60" />
      <div className="container-wide section-padding relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
              {t.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              {t.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-foreground-muted sm:text-lg">
              {t.supporting}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-border bg-background-elevated/70 p-6 md:p-10">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href={`mailto:${profile.email}`} className="min-w-[200px]">
                <Mail className="h-4 w-4" />
                {t.emailMe}
              </Button>
              <Button onClick={copyEmail} variant="secondary" className="min-w-[200px]">
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    {t.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {t.copyEmail}
                  </>
                )}
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-2xl border border-border bg-background/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-sm"
              >
                <Mail className="mb-3 h-5 w-5 text-accent" />
                <p className="text-sm text-foreground-subtle">{t.email}</p>
                <p className="mt-1 text-sm text-white" dir="ltr">
                  {profile.email}
                </p>
              </a>

              <div className="rounded-2xl border border-border bg-background/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                <MapPin className="mb-3 h-5 w-5 text-accent" />
                <p className="text-sm text-foreground-subtle">{t.location}</p>
                <p className="mt-1 text-sm text-white">{t.locationValue}</p>
              </div>

              {socialLinks
                .filter((link) => link.icon !== "email")
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-border bg-background/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-sm"
                  >
                    {link.icon === "github" ? (
                      <Github className="mb-3 h-5 w-5 text-accent" />
                    ) : (
                      <Linkedin className="mb-3 h-5 w-5 text-accent" />
                    )}
                    <p className="text-sm text-foreground-subtle">{link.label}</p>
                    <p className="mt-1 truncate text-sm text-white" dir="ltr">
                      {link.href}
                    </p>
                  </a>
                ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
