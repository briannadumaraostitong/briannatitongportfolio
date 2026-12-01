import Image from "next/image";
import { site } from "@/data/site";
import { ButtonLink } from "./ButtonLink";
import { ArrowDownIcon, DownloadIcon } from "./icons";

export function Hero() {
  return (
    <section id="about" aria-labelledby="hero-title" className="container-page section-y">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/*
          Text column: below the photo and centred on mobile/tablet,
          left column and left-aligned from 1024px (lg).
        */}
        <div className="order-last text-center lg:order-first lg:text-left">
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1
            id="hero-title"
            className="mt-2 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[64px]"
          >
            {site.name}
          </h1>
          <p className="mt-4 text-[18px] font-medium text-text md:text-[20px]">{site.subtitle}</p>
          {/* max-w keeps lines readable; mx-auto centres the box when stacked */}
          <p className="mx-auto mt-3 max-w-[520px] text-pretty text-[16px] text-text-muted md:text-[17px] lg:mx-0">
            {site.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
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
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[440px]">
            {/*
              Soft glow behind the head and shoulders. The outer div only positions it:
              a circle a bit wider than the photo, centred a little below the photo's middle.
              The inner div holds the gradient (and will get the slow pulse in Phase 4,
              kept separate so the pulse's transform doesn't fight the centring transform).
            */}
            <div
              className="pointer-events-none absolute left-1/2 top-[56%] aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              <div className="hero-glow size-full" />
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
