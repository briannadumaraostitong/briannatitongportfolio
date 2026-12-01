import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
  Inter Bold for the generated images (OG image and icons).
  next/og only bundles a regular-weight font, so without this the name and the
  "BT" monogram couldn't be bold. The .ttf is read at build time only; it's never
  sent to visitors. Inter is open source (SIL Open Font License).

  It's read once at the top of the module (not inside the image functions):
  reading files inside them would make Next.js treat the images as dynamic
  instead of generating them once at build time.
*/
const data = await readFile(join(process.cwd(), "src/app/fonts/Inter-Bold.ttf"));

export const interBold = { name: "Inter", data, weight: 700 as const, style: "normal" as const };
