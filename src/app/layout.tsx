import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Alegreya, Alegreya_Sans, IBM_Plex_Mono, Public_Sans } from "next/font/google";
import { SITE_URL, pageMetadata } from "@/lib/site";

const display = Alegreya_Sans({ subsets: ["latin"], weight: "800", variable: "--font-display" });
const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans" });
const sea = Alegreya({ subsets: ["latin"], weight: "500", style: "italic", variable: "--font-sea" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Cartography - Open Source Infrastructure Mapping Tool",
    description:
      "Cartography is an open source tool that maps your cloud, identity, code, and SaaS assets into one Neo4j graph, so you can see what you have and how it connects.",
    path: "/",
  }),
  icons: {
    icon: [
      { url: "/images/cartography-icon.svg", type: "image/svg+xml" },
      { url: "/images/favicon.ico", sizes: "32x32" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#DCEEF2" },
    { media: "(prefers-color-scheme: dark)", color: "#0E2A3F" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${sea.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
