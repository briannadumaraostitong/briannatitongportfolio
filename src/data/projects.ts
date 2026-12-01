// Project cards. To add a project, add one object to the `projects` array.

// >>> FILL THIS IN: your BunPlot GitHub repo URL. While empty, the GitHub button is hidden. <<<
export const BUNPLOT_REPO_URL = "";

export type ProjectLink = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type ProjectMedia =
  // Screenshots from /public, shown in a browser-window frame
  | { kind: "screenshots"; images: { src: string; alt: string }[] }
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
        { src: "/bunplot-1.png", alt: "BunPlot screenshot" },
        { src: "/bunplot-2.png", alt: "BunPlot screenshot 2" },
        { src: "/bunplot-3.png", alt: "BunPlot screenshot 3" },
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
    media: { kind: "placeholder", icon: "book", label: "Team capstone project" },
  },
];
