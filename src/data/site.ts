// Site-wide info and contact links. Used by the hero, contact section, footer and SEO.

// Your public URL. Change this if your Vercel domain ends up different.
export const SITE_URL = "https://briannatitongportfolio.vercel.app";

export const site = {
  name: "Brianna Titong",
  subtitle: "Student developer",
  // " " is a non-breaking space: keeps "I build" together so a lone "I" never ends a line
  tagline:
    "4th-year BS Computer Science student at De La Salle Lipa. I build and test web applications and I'm looking for an OJT/internship in 2027.",
  // Meta description for search results and link previews (based only on the hero text)
  description:
    "Brianna Titong, student developer. 4th-year BS Computer Science student at De La Salle Lipa. I build and test web applications and I'm looking for an OJT/internship in 2027.",
  resumeUrl: "/resume.pdf",
};

export const contact = {
  email: "briannadumaraostitong@gmail.com",
  emailHref: "mailto:briannadumaraostitong@gmail.com",
  linkedin: "https://www.linkedin.com/in/brianna-titong-1a246a389/",
  github: "https://github.com/briannadumaraostitong",
};

// Navbar links, in page order. `id` must match the section's id.
export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
