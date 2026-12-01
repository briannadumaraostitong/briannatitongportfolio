# Brianna Titong · Portfolio

A one-page personal portfolio: about, projects, skills and contact.

**Live:** https://briannatitongportfolio.vercel.app

## Tech

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS
- [Motion](https://motion.dev) for scroll reveals
- Fully static: no backend, database, API routes or environment variables
- Deployed on Vercel

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build (also checks types)
npm run start    # serve the production build
npm run lint     # ESLint
```

## Where to edit content

| What | File |
|---|---|
| Name, hero text, meta description, contact links, site URL (`SITE_URL`) | `src/data/site.ts` |
| Projects (text, tags, links, screenshots). BunPlot's GitHub link is `BUNPLOT_REPO_URL` at the top | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Colours, radius, spacing, animation keyframes | `src/app/globals.css` |
| Slideshow speed (`SLIDE_MS`) | `src/components/ScreenshotGallery.tsx` |
| Link-preview image, favicon | `src/app/opengraph-image.tsx`, `src/app/icon.tsx`, `src/app/apple-icon.tsx` |

Files in `public/`:

- `profile.webp`: hero photo (a transparent cutout); also used in the link-preview image
- `resume.pdf`: downloaded by the "Download Resume" button
- `bunplot-1.png`, `bunplot-2.png`, `bunplot-3.png`, `lasallia-1.png`: project screenshots

Missing screenshots are detected at build time and replaced with a neutral placeholder. After adding or removing a file in `public/`, restart `npm run dev`.

## Project structure

```
src/
  app/          layout, page, global styles, generated images, robots, sitemap
  components/   one file per section, plus small shared pieces
  data/         all page content
  lib/          build-time helpers (file check, font for generated images)
```

## Accessibility

- Semantic landmarks, one `h1`, skip link, visible focus styles, keyboard-friendly navigation
- Text contrast of at least 4.5:1
- Respects `prefers-reduced-motion`: animations and the slideshow autoplay are turned off
