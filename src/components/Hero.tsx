import Image from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { publicFileExists } from "@/lib/publicFiles";
import { ButtonLink } from "./ButtonLink";
import { ArrowDownIcon, DownloadIcon } from "./icons";

/*
  Hero entrance uses CSS keyframes (defined in globals.css), not Motion, so it starts at
  first paint instead of waiting for JavaScript. That keeps the photo and name (the
  largest things on screen, which Lighthouse measures) from being hidden while the page loads.
  `motion-safe:` means the animation only runs when the visitor hasn't asked for reduced
  motion; otherwise everything is simply shown.
*/
const fadeUp = "motion-safe:animate-fade-up";
// Stagger: each item starts 80ms after the previous one
const delay = (step: number): CSSProperties => ({ animationDelay: `${step * 80}ms` });

export function Hero() {
  // Build-time reminder: the Download Resume button needs public/resume.pdf
  if (!publicFileExists(site.resumeUrl)) {
    console.warn(`[portfolio] public${site.resumeUrl} is missing: "Download Resume" will 404.`);
  }

  return (
    <section id="about" aria-labelledby="hero-title" className="container-page section-y">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/*
          Text column: below the photo and centred on mobile/tablet,
          left column and left-aligned from 1024px (lg).
        */}
        <div className="order-last text-center lg:order-first lg:text-left">
          <p className={`eyebrow ${fadeUp}`} style={delay(0)}>
            Hi, I&apos;m
          </p>
          <h1
            id="hero-title"
            className={`mt-2 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[64px] ${fadeUp}`}
            style={delay(1)}
          >
            {site.name}
          </h1>
          <p
            className={`mt-4 text-[18px] font-medium text-text md:text-[20px] ${fadeUp}`}
            style={delay(2)}
          >
            {site.subtitle}
          </p>
          {/* max-w keeps lines readable; mx-auto centres the box when stacked */}
          <p
            className={`mx-auto mt-3 max-w-[520px] text-pretty text-[16px] text-text-muted md:text-[17px] lg:mx-0 ${fadeUp}`}
            style={delay(3)}
          >
            {site.tagline}
          </p>

          <div
            className={`mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start ${fadeUp}`}
            style={delay(4)}
          >
            <ButtonLink href="#projects" variant="primary" className="w-full sm:w-auto">
              View Projects
              <ArrowDownIcon />
            </ButtonLink>
            <ButtonLink
              href={site.resumeUrl}
              variant="secondary"
              download
              className="w-full sm:w-auto"
            >
              Download Resume
              <DownloadIcon />
            </ButtonLink>
          </div>
        </div>

        {/* Photo column (on top on mobile and tablet, right column from 1024px) */}
        <div className="order-first lg:order-last">
          {/* Photo + glow fade in and scale from 0.96 to 1 */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] motion-safe:animate-photo-in sm:max-w-[340px] lg:max-w-[440px]">
            {/*
              Soft glow behind the head and shoulders. The outer div only positions it:
              a circle a bit wider than the photo, centred a little below the photo's middle.
              The inner div holds the gradient and the slow pulse, kept separate so the
              pulse's scale doesn't fight the centring translate.
            */}
            <div
              className="pointer-events-none absolute left-1/2 top-[56%] aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              <div className="hero-glow size-full motion-safe:animate-glow-pulse" />
            </div>

            {/* Transparent cutout photo, anchored to the bottom; its flat cut edge is faded out */}
            <Image
              src="/profile.webp"
              alt="Brianna Titong"
              fill
              preload
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 340px, 280px"
              className="fade-bottom object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
