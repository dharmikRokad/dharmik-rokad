import type { ReactNode } from "react";

type PhoneFrameProps = {
  children: ReactNode;
  className?: string;
  label?: string;
};

/**
 * Flat, 2px indigo outline phone frame with no device brand details.
 */
export function PhoneFrame({ children, className = "", label }: PhoneFrameProps) {
  return (
    <div
      aria-label={label}
      className={`relative overflow-hidden rounded-[28px] border-2 border-ink bg-surface p-2 ${className}`.trim()}
    >
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[20px] border border-ink/25 bg-bg">
        {children}
      </div>
    </div>
  );
}
