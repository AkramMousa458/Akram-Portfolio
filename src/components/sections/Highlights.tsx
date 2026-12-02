"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { useI18n } from "@/i18n/provider";

export function Highlights() {
  const prefersReducedMotion = useReducedMotion();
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
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative mb-8 overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-accent-soft via-background-elevated to-background-elevated p-8 md:p-12"
            >
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -end-10 -top-10 h-56 w-56 rounded-full bg-accent/15 blur-3xl"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {t.standout}
              </p>
              <p className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
                <AnimatedCounter value={featured.value} suffix={featured.suffix} />
              </p>
              <p className="mt-4 max-w-xl text-lg text-foreground-muted md:text-xl">
                {featured.label}
              </p>
            </motion.div>
          </Reveal>
        ) : null}

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" delay={0.1}>
          {others.map((item) => (
            <StaggerItem key={item.id}>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group h-full rounded-2xl border border-border bg-background-elevated/70 p-6 transition-colors hover:border-accent/40 hover:shadow-glow-sm"
              >
                <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                  {item.label}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
