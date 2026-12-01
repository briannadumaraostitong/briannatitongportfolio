// Project cards. To add a project, add one object to the `projects` array.

// BunPlot's GitHub repo. If set to "", the GitHub button on the BunPlot card is hidden.
export const BUNPLOT_REPO_URL = "https://github.com/briannadumaraostitong/BunPlot";

export type ProjectLink = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type Screenshot = {
  /** Path inside /public, e.g. "/bunplot-1.png". Missing files are skipped automatically. */
  src: string;
  /** Short description of what the screenshot shows (read by screen readers) */
  alt: string;
  /**
   * Which part stays visible when the image is cropped to the 16:10 frame
   * (CSS object-position). Default "top". E.g. "left top" keeps the left edge.
   */
  position?: string;
};

export type ProjectMedia =
  // Screenshots from /public, shown in a browser-window frame (a placeholder if none exist)
  | { kind: "screenshots"; images: Screenshot[] }
  // No screenshot: a tinted box with an icon and a short label
  | { kind: "placeholder"; icon: "book"; label: string };

export type Project = {
  title: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  media: ProjectMedia;
};

export const projects: Project[] = [
  {
    title: "BunPlot",
    description:
      "A novel-planning web app I built and launched on my own. Writers can map out timelines, outlines, family trees and storyboards, and export their plans as PDF or Word files. It has user accounts, three visual themes, and security so each user only sees their own projects.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
    links: [
      { label: "Live Site", href: "https://bun-plot.vercel.app", variant: "primary" },
      { label: "GitHub", href: BUNPLOT_REPO_URL, variant: "secondary" },
    ],
    media: {
      kind: "screenshots",
      images: [
        // Screenshots are wider than 16:10, so the sides get cropped; `position` picks what stays
        { src: "/bunplot-1.png", alt: "BunPlot landing page", position: "35% top" },
        { src: "/bunplot-2.png", alt: "BunPlot timeline view of a sample novel", position: "left top" },
        { src: "/bunplot-3.png", alt: "BunPlot export dialog with a PDF preview" },
      ],
    },
  },
  {
    title: "Lasallia",
    description:
      "Our capstone project, a smart library system for the De La Salle Lipa Learning Resource Center. Students borrow books by tapping their school ID, make reservations, and ask an AI assistant questions about the library. I worked on the cataloging features, PDF/Excel report exports, and testing before release.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Supabase", "pgvector", "OpenAI"],
    links: [
      { label: "GitHub", href: "https://github.com/shanaczane/lasallia", variant: "secondary" },
    ],
    media: {
      kind: "screenshots",
      images: [{ src: "/lasallia-1.png", alt: "Lasallia sign-in page" }],
    },
  },
];
