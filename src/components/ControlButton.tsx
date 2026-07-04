import type { MouseEventHandler, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ControlButtonProps {
  children: ReactNode;
  isActive?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export function ControlButton({
  children,
  className,
  isActive = false,
  type = "button",
  ...props
}: ControlButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "rounded-2xl border px-4 py-3 text-sm font-semibold uppercase tracking-[0.22em] transition duration-200",
        isActive
          ? "border-lime-300/60 bg-lime-300/15 text-lime-100 shadow-[0_0_24px_rgba(57,255,20,0.18)]"
          : "border-white/10 bg-white/6 text-white/80 hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
