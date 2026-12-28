import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { LogoPetals } from "@/components/LogoPetals";

export const ogSize = { width: 1200, height: 630 };

const font = (weight: number) =>
  fs.readFileSync(
    path.join(process.cwd(), `node_modules/@fontsource/alegreya-sans/files/alegreya-sans-latin-${weight}-normal.woff`),
  );

/** Social card: headline on the sea, with a treasure-map route running to the logo. */
export function socialCard({ headline, detail }: { headline: string; detail: string }) {
  const size = headline.length > 75 ? 60 : headline.length > 45 ? 70 : 92;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#DCEEF2",
          color: "#14294F",
          fontFamily: "Alegreya Sans",
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path
            d="M1010 640C960 560 1040 520 1000 440S880 380 960 330 1230 340 1230 300V640Z"
            fill="#FCEBCB"
            stroke="#14294F"
            strokeWidth="5"
          />
          <path
            d="M430 566C560 500 640 630 780 566S930 500 1072 512"
            fill="none"
            stroke="#DF3B26"
            strokeWidth="8"
            strokeDasharray="20 17"
            strokeLinecap="round"
          />
          <path d="M1090 494l34 34m0-34l-34 34" stroke="#DF3B26" strokeWidth="11" strokeLinecap="round" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
          <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.015em" }}>{headline}</div>
          <div style={{ marginTop: 26, fontSize: 34, fontWeight: 500, lineHeight: 1.3, maxWidth: 840 }}>{detail}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="74" height="74" viewBox="9 12 76 76">
            {/* The image renderer drops components nested in an svg, so inline the result. */}
            {LogoPetals()}
          </svg>
          <div style={{ fontSize: 44, fontWeight: 800 }}>Cartography</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Alegreya Sans", data: font(500), weight: 500 },
        { name: "Alegreya Sans", data: font(800), weight: 800 },
      ],
    },
  );
}
