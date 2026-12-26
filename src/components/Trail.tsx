/** A dashed route through a few named stops, ending in an X. */
export function Trail({ stops }: { stops: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-y-2 text-xs font-semibold sm:text-sm">
      {stops.map((stop, i) => (
        // Each dash travels with the stop after it, so a wrapped row never ends in a loose dash.
        <li key={stop} className="flex items-center">
          {i > 0 && <span aria-hidden className="w-[15px] border-t-[3px] border-dashed border-current sm:w-7" />}
          <span className="whitespace-nowrap rounded-full border-2 border-current px-2.5 py-1 sm:px-3">{stop}</span>
          {i === stops.length - 1 && (
            <svg viewBox="0 0 20 20" width={18} height={18} aria-hidden className="ml-2.5 shrink-0">
              <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth={4.5} strokeLinecap="round" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
