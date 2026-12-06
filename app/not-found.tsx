import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[85vh] items-center pt-24 pb-16">
      <div className="woven-container max-w-2xl">
        <p className="font-label text-ink-soft">404 · Dropped stitch</p>
        <h1 className="text-display mt-4 text-ink">
          This thread ends in a loose end.
        </h1>

        {/* Loose-end thread SVG */}
        <svg
          viewBox="0 0 320 48"
          className="mt-6 h-12 w-full max-w-[320px]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 0 16 L 180 16 Q 210 16 220 28 T 260 36 T 308 26"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <circle
            cx="180"
            cy="16"
            r="5"
            fill="var(--accent)"
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
        </svg>

        <p className="mt-6 text-ink-soft">
          The page you asked for isn’t stitched here—head back to the main
          cloth.
        </p>

        <div className="mt-8">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </main>
  );
}
