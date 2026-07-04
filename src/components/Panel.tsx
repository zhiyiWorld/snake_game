import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PanelProps {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}

export function Panel({ title, eyebrow, children, className }: PanelProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-white/10 bg-white/6 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(57,255,20,0.18),transparent_42%)]" />
      <div className="relative space-y-5">
        <header className="space-y-2">
          {eyebrow ? (
            <p className="text-[11px] uppercase tracking-[0.5em] text-cyan-200/75">{eyebrow}</p>
          ) : null}
          <h2 className="font-display text-2xl uppercase tracking-[0.2em] text-white">{title}</h2>
        </header>
        {children}
      </div>
    </section>
  );
}
