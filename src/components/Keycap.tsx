interface KeycapProps {
  label: string;
}

export function Keycap({ label }: KeycapProps) {
  return (
    <span className="inline-flex min-w-12 items-center justify-center rounded-xl border border-white/10 bg-white/8 px-3 py-2 font-display text-sm uppercase tracking-[0.18em] text-cyan-100 shadow-[inset_0_-2px_0_rgba(0,0,0,0.24)]">
      {label}
    </span>
  );
}
