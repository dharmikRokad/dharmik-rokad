type StitchNodeProps = {
  reached?: boolean;
  className?: string;
  size?: "sm" | "md";
};

/**
 * Shirt-button node on the thread: hollow cotton button until its section
 * is reached, then filled with marigold and stitched with an indigo cross-thread.
 */
export function StitchNode({
  reached = false,
  className = "",
  size = "md",
}: StitchNodeProps) {
  const dim = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full transition-transform duration-300 ${dim} ${
        reached ? "is-reached scale-110" : "scale-100"
      } ${className}`.trim()}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-full w-full overflow-visible"
      >
        {/* Outer button disc */}
        <circle
          cx="10"
          cy="10"
          r="8.5"
          fill={reached ? "var(--accent)" : "var(--bg)"}
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
        {/* Inner button lip */}
        <circle
          cx="10"
          cy="10"
          r="6"
          stroke="var(--ink)"
          strokeOpacity={reached ? "0.45" : "0.25"}
          strokeWidth="0.9"
        />
        {/* 4 buttonholes */}
        <circle cx="7.8" cy="7.8" r="0.9" fill="var(--ink)" />
        <circle cx="12.2" cy="7.8" r="0.9" fill="var(--ink)" />
        <circle cx="7.8" cy="12.2" r="0.9" fill="var(--ink)" />
        <circle cx="12.2" cy="12.2" r="0.9" fill="var(--ink)" />
        {/* Cross-stitch thread when reached */}
        {reached && (
          <>
            <line
              x1="7.8"
              y1="7.8"
              x2="12.2"
              y2="12.2"
              stroke="var(--ink)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <line
              x1="12.2"
              y1="7.8"
              x2="7.8"
              y2="12.2"
              stroke="var(--ink)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </span>
  );
}
