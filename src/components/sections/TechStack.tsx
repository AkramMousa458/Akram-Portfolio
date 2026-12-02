"use client";

import type { ReactNode } from "react";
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
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { useI18n } from "@/i18n/provider";

const categoryIcons: Record<string, ReactNode> = {
  mobile: <Smartphone className="h-5 w-5" />,
  architecture: <Layers className="h-5 w-5" />,
  backend: <Database className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
  languages: <Code2 className="h-5 w-5" />,
};

const skillIconHints: Record<string, ReactNode> = {
  Flutter: <Smartphone className="h-4 w-4" />,
  Dart: <Braces className="h-4 w-4" />,
  Firebase: <Database className="h-4 w-4" />,
  Git: <GitBranch className="h-4 w-4" />,
  "Clean Architecture": <Boxes className="h-4 w-4" />,
};

export function TechStack() {
  const prefersReducedMotion = useReducedMotion();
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

        <Stagger className="grid gap-6 lg:grid-cols-2" delay={0.05}>
          {t.categories.map((category) => (
            <StaggerItem key={category.id}>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="h-full rounded-2xl border border-border bg-background-elevated/60 p-6 transition-colors hover:border-accent/30 hover:shadow-glow-sm md:p-8"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform group-hover:scale-105">
                    {categoryIcons[category.id] ?? <Layers className="h-5 w-5" />}
                  </span>
                  <h3 className="text-lg font-medium text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3.5 py-2 text-sm text-foreground-muted transition-colors hover:border-accent/40 hover:text-white"
                    >
                      <span className="text-accent/80">
                        {skillIconHints[skill] ?? (
                          <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
                        )}
                      </span>
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
