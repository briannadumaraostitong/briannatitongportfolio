import type { ReactNode } from "react";

type BrowserFrameProps = {
  /** Optional controls shown on the right of the top bar (e.g. the screenshot switcher) */
  toolbar?: ReactNode;
  children: ReactNode;
};

// A simple browser-window frame: a top bar with three grey dots, then the content.
// The top bar is always 44px tall (room for a 44px button), so every frame has the same height.
export function BrowserFrame({ toolbar, children }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-border bg-background">
      <div className="flex h-11 items-center justify-between border-b border-border bg-surface pl-3.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        {toolbar}
      </div>
      {children}
    </div>
  );
}
