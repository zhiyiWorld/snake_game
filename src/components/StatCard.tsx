import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  accent: string;
  icon: LucideIcon;
}

export function StatCard({ label, value, accent, icon: Icon }: StatCardProps) {
  return (
    <article className="rounded-[22px] border border-white/10 bg-black/30 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.35em] text-white/55">{label}</span>
        <Icon className="h-4 w-4" style={{ color: accent }} />
      </div>
      <p className="font-display text-3xl uppercase tracking-[0.18em]" style={{ color: accent }}>
        {value}
      </p>
    </article>
  );
}
