"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

export function CopyCommand({ command, tone = "light" }: { command: string; tone?: "light" | "navy" }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(command).then(() => setCopied(true))}
      aria-label={`Copy command: ${command}`}
      className={`group flex max-w-full items-start gap-3 rounded-xl px-4 py-3 text-left font-mono text-sm leading-relaxed transition-colors ${
        tone === "navy" ? "w-full justify-between bg-panel text-white hover:bg-panel-deep" : "bg-surface/75 hover:bg-surface dark:bg-sea-deep/50 dark:hover:bg-sea-deep"
      }`}
    >
      <code className="min-w-0 overflow-x-auto whitespace-pre">{command}</code>
      <Icon
        size={18}
        weight="bold"
        aria-hidden
        className={`mt-0.5 shrink-0 ${copied ? "text-tangerine" : "opacity-60 group-hover:opacity-100"}`}
      />
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
