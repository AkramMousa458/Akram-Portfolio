"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectMeta } from "@/data/projects";
import { MockPhone } from "@/components/projects/MockPhone";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const variantMap: Record<
  string,
  Array<"home" | "scan" | "control" | "audio" | "map" | "chart">
> = {
  "home-healers": ["home", "home", "home"],
  moqata3a: ["scan", "home", "home"],
  contech: ["control", "home"],
  shafie: ["audio", "home", "home"],
  pharmygo: ["map", "home"],
  "seizure-prediction": ["chart", "home"],
};

type ProjectShowcaseProps = {
  project: ProjectMeta;
  reverse?: boolean;
};

export function ProjectShowcase({ project, reverse }: ProjectShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const { locale, dictionary } = useI18n();
  const t = dictionary.projects;
  const content = t.items[project.slug as keyof typeof t.items];
  const variants = variantMap[project.slug] ?? ["home", "home"];
  const achievement =
    "achievement" in content ? (content.achievement as string | undefined) : undefined;

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-border bg-background-elevated/40 transition-colors hover:border-accent/30",
        project.featured && "border-accent/35 shadow-glow-sm",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(ellipse 50% 60% at ${reverse ? "15%" : "85%"} 20%, ${project.accent}22, transparent 70%)`,
        }}
      />

      <div
        className={cn(
          "relative grid items-center gap-10 p-6 md:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14",
          reverse && "lg:[&>*:first-child]:order-2",
        )}
      >
        <Reveal className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-accent">{project.number}</span>
            <span className="rounded-full border border-border px-3 py-1 text-xs text-foreground-muted">
              {content.category}
            </span>
            {achievement ? (
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold tracking-wide text-background"
                style={{ background: project.accent }}
              >
                {achievement}
              </span>
            ) : null}
          </div>

          <div>
            <h3 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              {content.name}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-foreground-muted md:text-lg">
              {content.description}
            </p>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-white">{t.myRole}</p>
            <p className="text-sm leading-relaxed text-foreground-muted">{content.role}</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-medium text-white">{t.keyFeatures}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {content.features.slice(0, 6).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-foreground-muted"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: project.accent }}
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-background/50 px-2.5 py-1 text-xs text-foreground-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/${locale}/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-sm text-white transition-colors hover:border-accent hover:text-accent"
            >
              {t.caseStudy}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-foreground-muted transition-colors hover:bg-accent-soft hover:text-accent"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="flex items-end justify-center gap-3 sm:gap-4">
            <MockPhone
              name={content.name}
              category={content.category}
              accent={project.accent}
              variant={variants[0]}
              offset="up"
              floatDelay={0}
              label="Mock"
            />
            {variants[1] ? (
              <MockPhone
                name={content.name}
                category={content.category}
                accent={project.accent}
                variant={variants[1]}
                offset="down"
                floatDelay={0.6}
                className="hidden sm:block"
                label="Mock"
              />
            ) : null}
          </div>
          <p className="mt-6 text-center text-xs text-foreground-subtle">
            {t.mockupNote}{" "}
            <code className="text-accent/80">public/images/projects/{project.slug}/</code>
          </p>
        </Reveal>
      </div>
    </motion.article>
  );
}
