import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { SITE_URL, site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "Brianna Titong | Portfolio";

/*
  SEO and link-preview tags.
  - metadataBase turns relative URLs (like the OG image) into full URLs using SITE_URL.
  - The preview image itself comes from app/opengraph-image.tsx (added automatically).
  - The favicon comes from app/icon.tsx and app/apple-icon.tsx (also automatic).
*/
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

// Colours the browser UI (e.g. the address bar on mobile) to match the page background
export const viewport: Viewport = {
  themeColor: "#FAFAF9",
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
