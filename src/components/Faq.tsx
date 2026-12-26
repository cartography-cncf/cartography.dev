import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

export function Faq({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <div className="divide-y-2 divide-rule border-y-2 border-rule">
      {items.map(({ question, answer }) => (
        <details key={question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {question}
            <Plus
              size={20}
              weight="bold"
              aria-hidden
              className="shrink-0 text-accent transition-transform group-open:rotate-45"
            />
          </summary>
          <div className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{answer}</div>
        </details>
      ))}
    </div>
  );
}
