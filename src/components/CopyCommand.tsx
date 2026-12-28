import { CopyButton } from "./CopyButton";

export function CopyCommand({ command, tone = "light" }: { command: string; tone?: "light" | "navy" }) {
  const navy = tone === "navy";
  return (
    <div
      className={`flex max-w-full items-start gap-2 rounded-xl py-1.5 pl-4 pr-1.5 font-mono text-[0.8125rem] sm:text-sm leading-relaxed ${
        navy ? "w-full justify-between bg-panel text-white" : "bg-surface/75 dark:bg-sea-deep/50"
      }`}
    >
      <code className="min-w-0 whitespace-pre-wrap py-1.5 [overflow-wrap:anywhere]">{command}</code>
      <CopyButton
        text={command}
        label={`Copy command: ${command}`}
        className={navy ? "hover:bg-white/15" : "hover:bg-surface dark:hover:bg-sea-deep"}
      />
    </div>
  );
}
