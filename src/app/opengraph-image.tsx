import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { SITE_URL, site } from "@/data/site";
import { interBold } from "@/lib/ogFont";

/*
  Link-preview image (Facebook, LinkedIn, Messenger, X, etc.).
  Generated once at build time as a 1200x630 PNG and served at /opengraph-image.
  Next.js adds the og:image tags automatically. X (Twitter) also uses this image.
  Note: ImageResponse supports a subset of CSS and every element with children needs display: flex.
*/
export const alt = `${site.name}, ${site.subtitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
  The photo. next/og can't draw WebP images (they come out blank), so sharp converts
  public/profile.webp to PNG here. This runs once at the top of the module during the
  build (doing it inside the function would make the route dynamic). Replacing
  profile.webp updates this image on the next build.
*/
// Layout numbers for the photo column (px)
const PHOTO_HEIGHT = 560;
const PHOTO_RIGHT = 60; // gap between the photo and the right edge
const GLOW_SIZE = 600;

// Also resized to the exact height it's drawn at, so it stays sharp and the file stays small
const photo = await sharp(await readFile(join(process.cwd(), "public/profile.webp")))
  .resize({ height: PHOTO_HEIGHT })
  .png()
  .toBuffer({ resolveWithObject: true });
const photoSrc = `data:image/png;base64,${photo.data.toString("base64")}`;
const PHOTO_WIDTH = photo.info.width; // keeps the photo's own proportions

/*
  The glow, drawn as a small SVG: a circle filled with a radial gradient from
  accent-glow (#BFDBFE) to fully transparent at its edge, so there's no hard rim.
  (next/og's CSS radial-gradient doesn't support "closest-side", which made a square.)
*/
const glowSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${GLOW_SIZE}" height="${GLOW_SIZE}">
  <defs>
    <radialGradient id="g">
      <stop offset="0%" stop-color="#BFDBFE" stop-opacity="1"/>
      <stop offset="45%" stop-color="#BFDBFE" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#BFDBFE" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="${GLOW_SIZE / 2}" cy="${GLOW_SIZE / 2}" r="${GLOW_SIZE / 2}" fill="url(#g)"/>
</svg>`;
const glowSrc = `data:image/svg+xml;base64,${Buffer.from(glowSvg).toString("base64")}`;

// "briannatitongportfolio.vercel.app" (from SITE_URL, so it follows any domain change)
const siteHost = new URL(SITE_URL).host;

export default function OpengraphImage() {
  // Centre the glow behind the photo, a little below its middle (like the hero)
  const photoCentreX = size.width - PHOTO_RIGHT - PHOTO_WIDTH / 2;
  const photoTop = size.height - PHOTO_HEIGHT;
  const glowCentreY = photoTop + PHOTO_HEIGHT * 0.56;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "Inter",
          background: "#FAFAF9",
        }}
      >
        {/* Accent bar down the left edge */}
        <div style={{ width: 24, height: "100%", background: "#1E3A8A" }} />

        {/* Soft glow behind the photo: same colours and fade as the hero */}
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og needs a plain <img> */}
        <img
          src={glowSrc}
          alt=""
          width={GLOW_SIZE}
          height={GLOW_SIZE}
          style={{
            position: "absolute",
            left: photoCentreX - GLOW_SIZE / 2,
            top: glowCentreY - GLOW_SIZE / 2,
          }}
        />

        {/* Photo on the right, standing on the bottom edge, bottom faded out like the hero */}
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og needs a plain <img> */}
        <img
          src={photoSrc}
          alt=""
          width={PHOTO_WIDTH}
          height={PHOTO_HEIGHT}
          style={{
            position: "absolute",
            right: PHOTO_RIGHT,
            bottom: 0,
            maskImage: "linear-gradient(to bottom, #000 78%, transparent 100%)",
          }}
        />

        {/* Text on the left */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 96,
          }}
        >
          <div
            style={{
              fontSize: 26,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#1E3A8A",
            }}
          >
            Portfolio
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 88,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#0F172A",
            }}
          >
            {site.name}
          </div>
          <div style={{ marginTop: 22, fontSize: 44, color: "#57534E" }}>{site.subtitle}</div>
        </div>

        {/* Site URL, small and muted, bottom left */}
        <div
          style={{
            position: "absolute",
            left: 24 + 96,
            bottom: 52,
            fontSize: 24,
            color: "#78716C",
          }}
        >
          {siteHost}
        </div>
      </div>
    ),
    { ...size, fonts: [interBold] },
  );
}
