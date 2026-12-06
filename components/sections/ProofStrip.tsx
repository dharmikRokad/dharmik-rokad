import { PROOF_METRICS } from "@/content/site";
import { CountUp } from "@/components/motion/CountUp";

export function ProofStrip() {
  return (
    <section
      id="proof"
      data-stitch="proof"
      aria-label="Key career numbers"
      className="border-y border-dashed border-ink/35 bg-surface/50 py-10 md:py-12"
    >
      <div className="woven-container">
        <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {PROOF_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`flex flex-col justify-between px-0 md:px-6 ${
                idx === 0 ? "md:pl-0" : ""
              } ${
                idx > 0
                  ? "md:border-l md:border-dashed md:border-ink/35"
                  : ""
              }`}
            >
              <dt className="font-label text-ink-soft order-2 mt-2">
                {metric.label}
              </dt>
              <dd className="font-display text-4xl text-ink md:text-5xl order-1">
                <CountUp target={metric.value} suffix={metric.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
