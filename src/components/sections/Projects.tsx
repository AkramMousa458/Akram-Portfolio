"use client";

import { projects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/provider";

export function Projects() {
  const { dictionary } = useI18n();
  const t = dictionary.projects;

  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="container-wide section-padding">
        <Reveal>
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </Reveal>

        <div className="space-y-10 md:space-y-14">
          {projects.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
