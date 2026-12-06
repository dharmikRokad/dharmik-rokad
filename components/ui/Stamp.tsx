import type { ReactNode } from "react";

type StampProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Small rotated (-4deg) fabric-label date tag used in Experience.
 */
export function Stamp({ children, className = "" }: StampProps) {
  return (
    <span
      className={`inline-block -rotate-4 border border-ink bg-surface px-3 py-1 font-label text-ink ${className}`.trim()}
    >
      {children}
    </span>
  );
}
