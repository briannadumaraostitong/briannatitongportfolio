import type { Project, ProjectMedia } from "@/data/projects";
import { publicFileExists } from "@/lib/publicFiles";
import { BrowserFrame } from "./BrowserFrame";
import { ButtonLink } from "./ButtonLink";
import { ScreenshotGallery } from "./ScreenshotGallery";
import { BookIcon, ExternalLinkIcon, GitHubIcon, ImageIcon } from "./icons";

export function ProjectCard({ project }: { project: Project }) {
  // Links with an empty href (e.g. BunPlot's GitHub before the URL is filled in) are hidden
  const links = project.links.filter((link) => link.href.trim() !== "");

  // Hover: card lifts 4px (only when motion is OK) and its shadow grows softly
  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-surface p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[translate,box-shadow] duration-300 ease-out hover:shadow-[0_16px_40px_-12px_rgba(15,23,42,0.18)] motion-safe:hover:-translate-y-1 md:p-6">
      <ProjectMediaArea media={project.media} title={project.title} />

      <h3 className="mt-6 text-[22px] font-bold tracking-[-0.01em]">{project.title}</h3>
      <p className="mt-2 text-[15px] text-text-muted md:text-[16px]">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-accent-soft px-3 py-1 text-[13px] font-medium text-accent"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* mt-auto pushes the buttons to the bottom so both cards line up */}
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {links.map((link) => (
          <ButtonLink key={link.label} href={link.href} variant={link.variant} external>
            {link.label === "GitHub" ? <GitHubIcon /> : <ExternalLinkIcon />}
            {link.label}
            <span className="sr-only"> for {project.title}</span>
          </ButtonLink>
        ))}
      </div>
    </article>
  );
}

function ProjectMediaArea({ media, title }: { media: ProjectMedia; title: string }) {
  // For projects with no screenshots planned: a tinted box with an icon and label
  if (media.kind === "placeholder") {
    return (
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-[14px] bg-accent-soft text-accent">
        <BookIcon width={40} height={40} strokeWidth={1.5} />
        <p className="text-[14px] font-semibold">{media.label}</p>
      </div>
    );
  }

  // Keep only screenshots whose files really exist in /public (checked at build time)
  const images = media.images.filter((image) => publicFileExists(image.src));

  if (images.length > 0) {
    return <ScreenshotGallery images={images} projectTitle={title} />;
  }

  // Fallback when no screenshot file exists: neutral placeholder instead of a broken image
  return (
    <BrowserFrame>
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 text-text-subtle">
        <ImageIcon width={32} height={32} strokeWidth={1.5} />
        <p className="text-[14px]">Screenshot coming soon</p>
      </div>
    </BrowserFrame>
  );
}
