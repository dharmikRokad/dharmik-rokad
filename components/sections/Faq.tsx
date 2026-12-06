"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS, FAQ_SECTION } from "@/content/faq";
import { Reveal } from "@/components/motion/Reveal";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/gsap";

const emptySubscribe = () => () => {};

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduced = useSyncExternalStore(
    emptySubscribe,
    () => prefersReducedMotion(),
    () => false
  );

  // Support deep-linking via #faq-<id> (e.g. #faq-pricing)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#faq-")) {
        const id = hash.replace("#faq-", "");
        if (FAQ_ITEMS.some((item) => item.id === id)) {
          setOpenId(id);
          const el = document.getElementById(`faq-${id}`);
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleToggle = (id: string) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) {
      trackEvent("faq_open", { id });
      window.history.replaceState(null, "", `#faq-${id}`);
    } else {
      window.history.replaceState(null, "", "#faq");
    }
  };

  return (
    <section
      id="faq"
      data-stitch="faq"
      className="woven-section border-t border-dashed border-ink/35"
    >
      <div className="woven-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="font-label text-ink-soft">{FAQ_SECTION.eyebrow}</p>
            <h2 className="text-h2 mt-3 text-ink">{FAQ_SECTION.heading}</h2>
          </Reveal>

          <div className="lg:col-span-8 border-t border-dashed border-ink/35">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  id={`faq-${item.id}`}
                  onMouseEnter={() => {
                    if (!reduced) {
                      setOpenId(item.id);
                      trackEvent("faq_open", { id: item.id });
                    }
                  }}
                  onMouseLeave={() => {
                    if (!reduced) {
                      setOpenId((prev) => (prev === item.id ? null : prev));
                    }
                  }}
                  className="border-b border-dashed border-ink/35"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => handleToggle(item.id)}
                      className="group flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer transition-colors hover:text-ink-soft"
                    >
                      <span className="font-display text-xl text-ink md:text-2xl">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border border-ink transition-transform duration-[250ms] ease-out group-hover:bg-accent group-hover:text-[#1B2A4A] ${
                          isOpen
                            ? "rotate-45 bg-accent text-[#1B2A4A]"
                            : "bg-surface text-ink"
                        }`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-${item.id}`}
                    className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-ink-soft">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
