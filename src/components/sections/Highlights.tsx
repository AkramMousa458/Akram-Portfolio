"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function Highlights() {
  const { dictionary } = useI18n();
  const t = dictionary.highlights;
  const featured = t.items.find((item) => "featured" in item && item.featured);
  const others = t.items.filter((item) => !("featured" in item && item.featured));

  return (
    <section id="highlights" className="relative py-20 md:py-28">
      <div className="container-wide section-padding">
        <Reveal>
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </Reveal>

        {featured ? (
          <Reveal delay={0.1}>
            <div className="relative mb-8 overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-accent-soft via-background-elevated to-background-elevated p-8 md:p-12">
              <div className="pointer-events-none absolute -end-10 -top-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {t.standout}
              </p>
              <p className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
                <AnimatedCounter value={featured.value} suffix={featured.suffix} />
              </p>
              <p className="mt-4 max-w-xl text-lg text-foreground-muted md:text-xl">
                {featured.label}
              </p>
            </div>
          </Reveal>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item, index) => (
            <Reveal key={item.id} delay={0.1 + index * 0.05}>
              <div
                className={cn(
                  "group h-full rounded-2xl border border-border bg-background-elevated/70 p-6 transition-colors hover:border-accent/40",
                )}
              >
                <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
