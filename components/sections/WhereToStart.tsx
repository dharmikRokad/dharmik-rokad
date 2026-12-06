"use client";

import { useSyncExternalStore, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { WHERE_TO_START } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { usePortfolioFlow } from "@/components/sections/PortfolioFlowContext";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/gsap";

const emptySubscribe = () => () => {};

export function WhereToStart() {
  const { selectProjectTypeAndJump } = usePortfolioFlow();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const reduced = useSyncExternalStore(
    emptySubscribe,
    () => prefersReducedMotion(),
    () => false
  );

  const handleToggle = (id: string) => {
    setExpandedId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        trackEvent("card_expand", { card_id: id });
      }
      return next;
    });
  };

  return (
    <section
      id="where-to-start"
      data-stitch="where-to-start"
      className="woven-section"
    >
      <div className="woven-container">
        <Reveal>
          <p className="font-label text-ink-soft">{WHERE_TO_START.eyebrow}</p>
          <h2 className="text-h2 mt-3 max-w-2xl text-ink">
            {WHERE_TO_START.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {WHERE_TO_START.cards.map((card, idx) => {
            const isOpen = reduced || expandedId === card.id;
            return (
              <div
                key={card.id}
                onMouseEnter={() => {
                  if (!reduced) {
                    setExpandedId(card.id);
                    trackEvent("card_expand", { card_id: card.id });
                  }
                }}
                onMouseLeave={() => {
                  if (!reduced) {
                    setExpandedId((prev) => (prev === card.id ? null : prev));
                  }
                }}
                className="group border border-ink bg-surface p-6 md:p-8 transition-colors duration-200 hover:border-ink"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`start-card-${card.id}`}
                  onClick={() => handleToggle(card.id)}
                  className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <span className="font-label text-ink-soft">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display mt-2 text-2xl text-ink md:text-3xl">
                      {card.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-ink transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-accent text-[#1B2A4A]" : "bg-bg text-ink"
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </button>

                <div
                  id={`start-card-${card.id}`}
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="mt-5 border-t border-dashed border-ink/35 pt-4">
                      <p className="text-ink-soft">{card.approach}</p>
                      <button
                        type="button"
                        onClick={() =>
                          selectProjectTypeAndJump(card.projectTypeValue)
                        }
                        className="mt-4 inline-flex items-center gap-2 font-label text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-ink-soft cursor-pointer"
                      >
                        {WHERE_TO_START.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
