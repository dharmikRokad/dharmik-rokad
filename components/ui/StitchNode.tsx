type StitchNodeProps = {
  reached?: boolean;
  className?: string;
  size?: "sm" | "md";
};

/**
 * 12px circle on the thread, hollow until its section is reached, then filled with marigold.
 */
export function StitchNode({
  reached = false,
  className = "",
  size = "md",
}: StitchNodeProps) {
  const dim = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";
  return (
    <span
      aria-hidden="true"
      className={`inline-block rounded-full border-[1.5px] border-ink transition-all duration-300 ${dim} ${
        reached
          ? "is-reached bg-accent scale-100"
          : "bg-bg scale-100"
      } ${className}`.trim()}
    />
  );
}
