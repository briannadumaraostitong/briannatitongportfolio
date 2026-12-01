import { projects } from "@/data/projects";
import { FadeIn } from "./FadeIn";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page section-y">
      <FadeIn>
        <SectionHeading id="projects-title" eyebrow="Work" title="Projects" />
      </FadeIn>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project, i) => (
          // h-full so both cards in a row stay the same height; small stagger between cards
          <FadeIn key={project.title} delay={i * 0.08} className="h-full">
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
