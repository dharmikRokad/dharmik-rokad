"use client";

type ToastProps = {
  message: string;
  visible: boolean;
};

export function Toast({ message, visible }: ToastProps) {
  if (!visible) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[1100] border border-ink bg-accent px-4 py-2 font-label text-[#1B2A4A]"
    >
      {message}
    </div>
  );
}
