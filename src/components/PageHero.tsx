import type { ReactNode } from "react";

/** The sea-colored band at the top of every inner page. */
export function PageHero({ title, intro, children }: { title: string; intro: ReactNode; children?: ReactNode }) {
  return (
    <>
      <div className="bg-sea">
        <div className="page pb-6 pt-10 sm:pt-16">
          <h1 className="h-page max-w-4xl">{title}</h1>
          <div className="mt-5 max-w-2xl text-lg leading-relaxed text-navy sm:text-xl">{intro}</div>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
      <div aria-hidden className="dither text-sea" />
    </>
  );
}
