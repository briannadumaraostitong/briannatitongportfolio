// A link styled as a button. Used for every button-looking link on the page,
// so primary/secondary styles live in one place.
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "secondary";
  /** Opens in a new tab with rel="noopener noreferrer" */
  external?: boolean;
  /** Adds the `download` attribute (for the resume) */
  download?: boolean;
  className?: string;
  children: ReactNode;
};

/*
  Hover: lifts 2px. Press: scales to 0.98. Both only when motion is OK (motion-safe:).
  Tailwind's translate/scale use separate CSS properties, so the two don't overwrite each other.
*/
const base =
  "inline-flex min-h-11 items-center whitespace-nowrap justify-center gap-2 rounded-button px-5 py-2.5 text-[15px] font-semibold transition-[color,background-color,border-color,translate,scale] duration-200 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]";

const variants = {
  primary: "bg-accent text-white hover:bg-[#172f73]",
  secondary: "border border-border bg-surface text-text hover:border-text-subtle",
};

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  download = false,
  className = "",
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...(download && { download: true })}
    >
      {children}
      {/* Tells screen reader users the link leaves the page */}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
