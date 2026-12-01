import fs from "node:fs";
import path from "node:path";

/*
  Checks at build time whether a file exists in /public (e.g. "/bunplot-1.png").
  The page is pre-rendered once during `npm run build`, so this runs on your machine
  or Vercel's build server, never in the visitor's browser. Missing images are simply
  left out (and a neutral placeholder shown) instead of appearing as broken images.

  Note: after adding or removing a file in /public, restart `npm run dev` or rebuild
  so the check runs again.
*/
export function publicFileExists(src: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}
