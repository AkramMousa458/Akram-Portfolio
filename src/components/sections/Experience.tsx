"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/provider";

export function Experience() {
  const { dictionary } = useI18n();
  const t = dictionary.experience;

  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="container-wide section-padding">
        <Reveal>
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </Reveal>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 start-4 top-0 w-px bg-gradient-to-b from-accent via-border to-transparent md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2" />

          <div className="space-y-10">
            {t.items.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.08}>
                <div className="relative grid gap-6 md:grid-cols-2">
                  <div
                    className={
                      index % 2 === 0
                        ? "md:pe-12 md:text-end"
                        : "md:col-start-2 md:ps-12"
                    }
                  >
                    <div className="rounded-2xl border border-border bg-background-elevated/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-glow-sm">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                        {item.startDate} — {item.endDate}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm text-foreground-muted">
                        {item.company} · {item.location}
                      </p>
                      <ul className="mt-5 space-y-3 text-start">
                        {item.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className="flex gap-2 text-sm leading-relaxed text-foreground-muted"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <span className="absolute start-4 top-8 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background md:start-1/2 rtl:translate-x-1/2" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
