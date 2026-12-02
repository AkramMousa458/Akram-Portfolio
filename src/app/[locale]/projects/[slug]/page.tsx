import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { MockPhone } from "@/components/projects/MockPhone";
import { ProjectNav } from "@/components/projects/ProjectNav";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return {};
  const dictionary = await getDictionary(localeParam);
  const project = getProjectBySlug(slug);
  const content = dictionary.projects.items[slug as keyof typeof dictionary.projects.items];
  if (!project || !content) return {};

  return {
    title: content.name,
    description: content.description,
    openGraph: {
      title: `${content.name} | Akram Mousa`,
      description: content.description,
    },
  };
}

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

export default async function ProjectPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const dictionary = await getDictionary(locale);
  const project = getProjectBySlug(slug);
  const content = dictionary.projects.items[slug as keyof typeof dictionary.projects.items];
  if (!project || !content) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const variants = variantMap[project.slug] ?? ["home", "home"];
  const t = dictionary.projects;
  const achievement =
    "achievement" in content ? (content.achievement as string | undefined) : undefined;
  const BackIcon = locale === "ar" ? ArrowRight : ArrowLeft;

  return (
    <div className="pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="container-wide section-padding">
        <Link
          href={`/${locale}/#projects`}
          className="mb-10 inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-accent"
        >
          <BackIcon className="h-4 w-4" />
          {t.backToProjects}
        </Link>

        <header className="relative overflow-hidden rounded-[2rem] border border-border bg-background-elevated/50 p-8 md:p-12">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 60% 50% at 80% 0%, ${project.accent}22, transparent 70%)`,
            }}
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm text-accent">{project.number}</span>
                <span className="rounded-full border border-border px-3 py-1 text-xs text-foreground-muted">
                  {content.category}
                </span>
                {achievement ? (
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold text-background"
                    style={{ background: project.accent }}
                  >
                    {achievement}
                  </span>
                ) : null}
              </div>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                {content.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-muted">
                {content.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-background"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <MockPhone
                name={content.name}
                category={content.category}
                accent={project.accent}
                variant={variants[0]}
                offset="up"
              />
              {variants[1] ? (
                <MockPhone
                  name={content.name}
                  category={content.category}
                  accent={project.accent}
                  variant={variants[1]}
                  offset="down"
                  className="hidden sm:block"
                />
              ) : null}
            </div>
          </div>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <section className="rounded-2xl border border-border bg-background-elevated/50 p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">{t.productOverview}</h2>
              <p className="mt-4 leading-relaxed text-foreground-muted">
                {content.description}
              </p>
            </section>

            <section className="rounded-2xl border border-border bg-background-elevated/50 p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">{t.myRole}</h2>
              <p className="mt-3 text-foreground-muted">{content.role}</p>
              <ul className="mt-5 space-y-3">
                {content.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-foreground-muted"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: project.accent }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border bg-background-elevated/50 p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">
                {t.challengesSolutions}
              </h2>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-sm font-medium text-white">{t.challenges}</p>
                  <ul className="space-y-3">
                    {content.challenges.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-white">{t.solutions}</p>
                  <ul className="space-y-3">
                    {content.solutions.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-8">
            <section className="rounded-2xl border border-border bg-background-elevated/50 p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">{t.keyFeatures}</h2>
              <ul className="mt-5 space-y-3">
                {content.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-foreground-muted">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: project.accent }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border bg-background-elevated/50 p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">{t.technologyStack}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-background-elevated/50 p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">{t.screenshots}</h2>
              <p className="mt-3 text-sm text-foreground-muted">{t.screenshotsNote}</p>
              <div className="mt-6 flex justify-center gap-3 overflow-x-auto pb-2">
                {variants.map((variant, index) => (
                  <MockPhone
                    key={`${variant}-${index}`}
                    name={content.name}
                    category={content.category}
                    accent={project.accent}
                    variant={variant}
                    className="w-[150px] shrink-0 sm:w-[170px]"
                  />
                ))}
              </div>
            </section>
          </aside>
        </div>

        <ProjectNav prev={prev} next={next} />
      </div>
    </div>
  );
}
