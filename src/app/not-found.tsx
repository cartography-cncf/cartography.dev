import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found | Cartography",
  // Without this, a missing page would inherit the home page as its canonical URL.
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="bg-sea">
          <div className="page flex flex-col items-center pb-10 pt-20 text-center">
            <svg viewBox="0 0 240 90" width={280} aria-hidden fill="none" strokeLinecap="round">
              <path d="M8 70C50 10 90 90 130 46S180 20 204 38" stroke="#DF3B26" strokeWidth={6} strokeDasharray="13 12" />
              <text x={208} y={62} fontSize={54} fontWeight={800} fill="currentColor" className="font-display">
                ?
              </text>
            </svg>
            <h1 className="h-page mt-6">You&apos;ve sailed off the map</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              This page doesn&apos;t exist, or it moved. Head back to charted waters.
            </p>
            <Link href="/" className="btn btn-primary mt-8">
              Go to the home page
            </Link>
          </div>
        </div>
        <div aria-hidden className="dither text-sea" />
      </main>
      <SiteFooter />
    </>
  );
}
