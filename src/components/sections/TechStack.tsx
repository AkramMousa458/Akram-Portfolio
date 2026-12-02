"use client";

import {
  Boxes,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers,
  Smartphone,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/provider";

const categoryIcons: Record<string, React.ReactNode> = {
  mobile: <Smartphone className="h-5 w-5" />,
  architecture: <Layers className="h-5 w-5" />,
  backend: <Database className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
  languages: <Code2 className="h-5 w-5" />,
};

const skillIconHints: Record<string, React.ReactNode> = {
  Flutter: <Smartphone className="h-4 w-4" />,
  Dart: <Braces className="h-4 w-4" />,
  Firebase: <Database className="h-4 w-4" />,
  Git: <GitBranch className="h-4 w-4" />,
  "Clean Architecture": <Boxes className="h-4 w-4" />,
};

export function TechStack() {
  const { dictionary } = useI18n();
  const t = dictionary.techStack;

  return (
    <section id="tech-stack" className="relative py-20 md:py-28">
      <div className="container-wide section-padding">
        <Reveal>
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {t.categories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-background-elevated/60 p-6 transition-colors hover:border-accent/30 md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    {categoryIcons[category.id] ?? <Layers className="h-5 w-5" />}
                  </span>
                  <h3 className="text-lg font-medium text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="group inline-flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3.5 py-2 text-sm text-foreground-muted transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-white"
                    >
                      <span className="text-accent/80 transition-colors group-hover:text-accent">
                        {skillIconHints[skill] ?? (
                          <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
                        )}
                      </span>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
