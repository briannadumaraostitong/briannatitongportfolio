"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/data/site";
import { CloseIcon, MenuIcon } from "./icons";

type SectionId = (typeof navLinks)[number]["id"];

export function Navbar() {
  const [active, setActive] = useState<SectionId>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  /*
    Scroll spy.
    The observer's rootMargin shrinks the "viewport" to a thin line at 40% of
    the screen height (-40% from the top, -60% from the bottom). Whichever
    section is crossing that line is the one being read, so it becomes active.
  */
  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    // The last section may be too short to ever reach the 40% line,
    // so when the page is scrolled to the very bottom, mark the last link active.
    const lastId = navLinks[navLinks.length - 1].id;
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) setActive(lastId);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile menu with Escape and give focus back to the menu button
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id: SectionId) => {
    setActive(id); // highlight immediately instead of waiting for the scroll to finish
    setMenuOpen(false);
  };

  const linkClass = (id: SectionId) =>
    `rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
      active === id ? "bg-accent-soft text-accent" : "text-text-muted hover:text-text"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between">
        <a
          href="#about"
          onClick={() => handleLinkClick("about")}
          aria-label="Brianna Titong, back to top"
          className="rounded-md text-[20px] font-bold tracking-[-0.02em]"
        >
          Brianna<span className="text-accent">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => handleLinkClick(id)}
                aria-current={active === id ? "true" : undefined}
                className={linkClass(id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button (44x44 tap target) */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex size-11 items-center justify-center rounded-button text-text hover:bg-accent-soft md:hidden"
        >
          {menuOpen ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
        </button>
      </nav>

      {/* Mobile menu: a vertical link list under the bar */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-border bg-background md:hidden"
      >
        <ul className="container-page flex flex-col gap-1 py-3">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => handleLinkClick(id)}
                aria-current={active === id ? "true" : undefined}
                className={`block ${linkClass(id)}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
