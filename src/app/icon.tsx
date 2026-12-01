import { ImageResponse } from "next/og";
import { interBold } from "@/lib/ogFont";

/*
  Browser-tab favicon: a "BT" monogram, white letters on the accent colour
  in a rounded square. Generated at build time as a 32x32 PNG; Next.js adds the
  <link rel="icon"> tag automatically.
*/
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          fontFamily: "Inter",
          alignItems: "center",
          justifyContent: "center",
          background: "#1E3A8A",
          borderRadius: 7,
          color: "#FFFFFF",
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "-0.02em",
        }}
      >
        BT
      </div>
    ),
    { ...size, fonts: [interBold] },
  );
}
