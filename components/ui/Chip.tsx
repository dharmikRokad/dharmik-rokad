import type { ReactNode } from "react";

type ChipProps = {
  children: ReactNode;
  active?: boolean;
  className?: string;
};

export function Chip({ children, active = false, className = "" }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-ink px-3.5 py-1.5 font-label ${
        active ? "bg-accent text-[#1B2A4A]" : "bg-transparent text-ink"
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}
