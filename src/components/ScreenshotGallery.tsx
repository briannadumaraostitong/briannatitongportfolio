"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { useReducedMotion } from "motion/react";
import type { Screenshot } from "@/data/projects";
import { BrowserFrame } from "./BrowserFrame";
import { PauseIcon, PlayIcon } from "./icons";

type ScreenshotGalleryProps = {
  /** Only screenshots that exist in /public (filtered at build time by ProjectCard) */
  images: Screenshot[];
  projectTitle: string;
};

// How long each screenshot stays before moving to the next one (milliseconds).
// Change this one number to speed up or slow down the slideshow. The progress pill follows it.
const SLIDE_MS = 2500;

/*
  Screenshot gallery inside the browser frame.

  - All screenshots are stacked in the same 16:10 box; only the active one has
    opacity 1, so switching is a crossfade with no layout shift.
  - With 2+ screenshots it auto-plays every SLIDE_MS and shows dot buttons plus
    a pause/play button in the frame's top bar. With 1 screenshot it's static.
  - object-cover crops whatever doesn't fit; each screenshot's `position`
    (default "top") decides which part stays visible.
*/
export function ScreenshotGallery({ images, projectTitle }: ScreenshotGalleryProps) {
  const hasSlideshow = images.length > 1;
  const [index, setIndex] = useState(0);

  // true when the visitor's OS asks for reduced motion (null before it's known)
  const prefersReducedMotion = useReducedMotion();

  /*
    Pause logic. The slideshow runs only when ALL of these allow it:
    - userPaused: the pause/play button. null = the user hasn't pressed it yet, so we
      use the default: paused with reduced motion, playing otherwise. Once pressed,
      their choice sticks until they press it again.
    - hovered: the mouse is over the screenshot.
    - keyboardFocus: a dot or the pause button has keyboard focus.
    - inView: the gallery is on screen (IntersectionObserver below).
  */
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [inView, setInView] = useState(false);

  const isPausedByUser = userPaused ?? Boolean(prefersReducedMotion);
  const running = hasSlideshow && !isPausedByUser && !hovered && !keyboardFocus && inView;

  const containerRef = useRef<HTMLDivElement>(null);
  // Time spent on the current screenshot (ms). A ref, so updating it doesn't re-render.
  const elapsedRef = useRef(0);
  // The progress fill inside the active dot; the timer sets its width directly.
  const fillRef = useRef<HTMLSpanElement>(null);

  // Pause when the gallery is scrolled out of view, resume when it's back
  useEffect(() => {
    if (!hasSlideshow || !containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasSlideshow]);

  /*
    Timer. While `running`, a requestAnimationFrame loop adds the time since the last
    frame to elapsedRef and stretches the progress fill (scaleX 0 -> 1).
    When elapsed reaches SLIDE_MS it moves to the next screenshot and starts again from 0.
    When anything pauses it, the loop stops, so elapsed (and the fill) stay where they
    were and continue from there on resume.
  */
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      elapsedRef.current += now - last;
      last = now;
      if (elapsedRef.current >= SLIDE_MS) {
        elapsedRef.current = 0;
        setIndex((i) => (i + 1) % images.length);
      }
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${elapsedRef.current / SLIDE_MS})`;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, images.length]);

  // Dot click: jump to that screenshot and restart the timer
  const goTo = (i: number) => {
    elapsedRef.current = 0;
    if (fillRef.current) fillRef.current.style.transform = "scaleX(0)";
    setIndex(i);
  };

  // Count only keyboard focus (:focus-visible), so clicking a dot with the mouse
  // doesn't pause the slideshow. Leaving the controls entirely clears it.
  const onControlsFocus = (event: FocusEvent<HTMLDivElement>) =>
    setKeyboardFocus(event.target.matches(":focus-visible"));
  const onControlsBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false);
  };

  const controls = hasSlideshow ? (
    <div className="flex items-center" onFocus={onControlsFocus} onBlur={onControlsBlur}>
      <div role="group" aria-label={`${projectTitle} screenshots`} className="flex">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => goTo(i)}
            aria-pressed={i === index}
            aria-label={`Screenshot ${i + 1} of ${images.length}: ${image.alt}`}
            // 24px-tall hit area around a small dot; the active dot is a wider pill
            className="grid h-6 w-7 place-items-center rounded-full"
          >
            {i === index ? (
              // Active: a pill track that fills from left to right over SLIDE_MS
              <span className="block h-2 w-5 overflow-hidden rounded-full bg-accent/35">
                <span
                  ref={fillRef}
                  className="block h-full w-full origin-left rounded-full bg-accent"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
            ) : (
              <span className="block size-2 rounded-full bg-text-subtle" />
            )}
          </button>
        ))}
      </div>

      {/* 44x44 hit area, the full height of the frame's top bar */}
      <button
        type="button"
        onClick={() => setUserPaused(!isPausedByUser)}
        aria-label={isPausedByUser ? "Play slideshow" : "Pause slideshow"}
        // -outline-offset-4 keeps the focus ring inside the frame (the frame clips its edges)
        className="grid size-11 place-items-center rounded-full text-text-muted -outline-offset-4 hover:text-text"
      >
        {isPausedByUser ? <PlayIcon width={14} height={14} /> : <PauseIcon width={14} height={14} />}
      </button>
    </div>
  ) : undefined;

  return (
    <div ref={containerRef}>
      <BrowserFrame toolbar={controls}>
        <div
          className="relative aspect-[16/10] bg-background"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {images.map((image, i) => (
            // Stacked images: only the active one is visible (and exposed to screen readers).
            // motion-reduce:transition-none -> instant switch with reduced motion.
            <div
              key={image.src}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-600 ease-in-out motion-reduce:transition-none ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 520px, 100vw"
                className="object-cover"
                style={{ objectPosition: image.position ?? "top" }}
              />
            </div>
          ))}
        </div>
      </BrowserFrame>
    </div>
  );
}
