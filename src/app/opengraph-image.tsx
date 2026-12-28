import { ogSize, socialCard } from "@/lib/og";

export const alt = "Cartography maps your infrastructure";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return socialCard({
    headline: "Cartography maps your infrastructure",
    detail: "Open source. See what you have, who can reach it, and how it all connects.",
  });
}
