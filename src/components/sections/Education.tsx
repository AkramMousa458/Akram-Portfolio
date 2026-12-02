"use client";

import { BookOpen, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/provider";

export function Education() {
  const { dictionary } = useI18n();
  const t = dictionary.education;

  return (
    <section id="education" className="relative py-20 md:py-28">
      <div className="container-wide section-padding">
        <Reveal>
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </Reveal>

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-background-elevated/70 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-glow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-semibold text-white">{t.degree}</h3>
              <p className="mt-2 text-foreground-muted">{t.institution}</p>
              <p className="mt-4 font-mono text-sm text-accent">{t.period}</p>
              <p className="mt-6 inline-flex rounded-full border border-accent/30 bg-accent-soft px-4 py-2 text-sm text-accent">
                {t.highlight}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-border bg-background-elevated/70 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-glow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-white">{t.coursesTitle}</h3>
              <ul className="mt-5 space-y-3">
                {t.courses.map((course) => (
                  <li
                    key={course}
                    className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/40 px-4 py-3 text-sm text-foreground-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
