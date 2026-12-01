// Skill groups shown in the Skills section, in display order.

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript", "C++"] },
  { title: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
  { title: "Backend & data", items: ["FastAPI", "PostgreSQL", "Supabase", "REST APIs"] },
  { title: "Tools", items: ["Git & GitHub", "Docker", "pytest", "Vercel"] },
];
