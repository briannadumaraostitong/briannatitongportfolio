import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page section-y">
      <SectionHeading id="projects-title" eyebrow="Work" title="Projects" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
