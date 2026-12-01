import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Open Graph, Twitter card and metadataBase are added in Phase 6.
export const metadata: Metadata = {
  title: "Brianna Titong | Portfolio",
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {/* Hidden until focused with the keyboard, then jumps past the navbar */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-button focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-accent focus:shadow-md"
        >
          Skip to content
        </a>
        {/*
          If JavaScript is off, scroll-reveal items would stay invisible (they start at
          opacity 0 and Motion never runs), so this rule forces them to show.
        */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
