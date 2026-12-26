const TOKENS =
  /("[^"]*")|(\[:[^\]]+\])|(:[A-Z][A-Za-z0-9]*)|\b(MATCH|WHERE|RETURN|DISTINCT|LIMIT|AND|OR|true|false)\b/g;

const COLORS = ["text-[#FFC79E]", "text-[#8FD3E8]", "text-[#FFB38A]", "font-medium text-[#F9DFA9]"];

/** Highlights Cypher for a navy background. */
export function Cypher({ code, className = "" }: { code: string; className?: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;

  for (const match of Array.from(code.matchAll(TOKENS))) {
    const start = match.index ?? 0;
    const color = COLORS[match.slice(1).findIndex(Boolean)];
    parts.push(code.slice(last, start));
    parts.push(
      <span key={start} className={color}>
        {match[0]}
      </span>,
    );
    last = start + match[0].length;
  }
  parts.push(code.slice(last));

  return (
    <pre
      tabIndex={0}
      aria-label="Cypher query"
      className={`overflow-x-auto font-mono text-[0.8125rem] leading-relaxed text-white/90 ${className}`}
    >
      <code>{parts}</code>
    </pre>
  );
}
