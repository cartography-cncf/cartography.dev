import { Fragment } from "react";

/** A dashed route through a few named stops, ending in an X. */
export function Trail({ stops }: { stops: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-y-2 text-sm font-semibold">
      {stops.map((stop, i) => (
        <Fragment key={stop}>
          <li className="rounded-full border-2 border-current px-3 py-1">{stop}</li>
          {i < stops.length - 1 && (
            <li aria-hidden className="w-5 border-t-[3px] border-dashed border-current sm:w-7" />
          )}
        </Fragment>
      ))}
      <li aria-hidden className="ml-2.5">
        <svg viewBox="0 0 20 20" width={18} height={18}>
          <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth={4.5} strokeLinecap="round" />
        </svg>
      </li>
    </ol>
  );
}
