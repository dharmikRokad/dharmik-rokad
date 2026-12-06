type SeamProps = {
  className?: string;
  vertical?: boolean;
};

export function Seam({ className = "", vertical = false }: SeamProps) {
  if (vertical) {
    return (
      <div
        aria-hidden="true"
        className={`border-l border-dashed border-ink/35 ${className}`.trim()}
      />
    );
  }
  return <hr aria-hidden="true" className={`woven-seam ${className}`.trim()} />;
}
