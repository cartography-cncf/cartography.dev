import type { ReactNode } from "react";

/** The sea-colored band at the top of every inner page. */
export function PageHero({ title, intro, children }: { title: string; intro: ReactNode; children?: ReactNode }) {
  return (
    <>
      <div className="bg-sea">
        <div className="page pb-4 pt-6 sm:pb-6 sm:pt-16">
          <h1 className="h-page max-w-4xl">{title}</h1>
          <div className="mt-4 max-w-2xl sm:mt-5 text-lg leading-relaxed text-ink sm:text-xl">{intro}</div>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
      <div aria-hidden className="dither text-sea" />
    </>
  );
}
