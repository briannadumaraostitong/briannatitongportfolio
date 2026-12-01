import { ImageResponse } from "next/og";
import { interBold } from "@/lib/ogFont";

/*
  Icon used when someone saves the site to their iPhone/iPad home screen.
  180x180 PNG. It's a full square on purpose: iOS rounds the corners itself.
*/
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          color: "#FFFFFF",
          fontSize: 84,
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
