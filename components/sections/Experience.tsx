"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, FileText } from "lucide-react";
import { EXPERIENCE_HEADER, EXPERIENCE_ROLES } from "@/content/experience";
import { Stamp } from "@/components/ui/Stamp";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/motion/Reveal";
import { trackEvent } from "@/lib/analytics";

export function Experience() {
  return (
    <section
      id="experience"
      data-stitch="experience"
      className="woven-section border-t border-dashed border-ink/35"
    >
      <div className="woven-container">
        {/* Header with circular dashed-stitch portrait and single résumé link */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="flex items-center gap-6">
            <div className="shrink-0 rounded-full border-2 border-dashed border-ink p-1.5">
              <div className="h-20 w-20 overflow-hidden rounded-full border border-ink bg-surface md:h-24 md:w-24">
                <Image
                  src={EXPERIENCE_HEADER.portraitSrc}
                  alt={EXPERIENCE_HEADER.portraitAlt}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div>
              <p className="font-label text-ink-soft">
                {EXPERIENCE_HEADER.eyebrow}
              </p>
              <h2 className="text-h2 mt-2 text-ink">
                {EXPERIENCE_HEADER.heading}
              </h2>
            </div>
          </Reveal>

          <div>
            <Link
              href={EXPERIENCE_HEADER.resumeHref}
              onClick={() => trackEvent("resume_download")}
              className="inline-flex h-12 items-center gap-2.5 border border-ink bg-ink px-6 font-label text-bg transition-colors duration-200 hover:bg-accent hover:text-[#1B2A4A]"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} />
              {EXPERIENCE_HEADER.resumeLabel}
            </Link>
          </div>
        </div>

        {/* Timeline entries with vertical thread passing through each Stamp */}
        <div className="relative mt-14 pl-6 md:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-2 top-2 border-l border-dashed border-ink/40 md:left-3"
          />

          <div className="space-y-12">
            {EXPERIENCE_ROLES.map((item) => (
              <Reveal key={item.id} className="relative">
                {/* Thread node aligned with Stamp */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-3 h-3 w-3 rounded-full border-[1.5px] border-ink bg-accent md:-left-[34px]"
                />

                <div className="border border-ink bg-surface p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl text-ink md:text-3xl">
                        {item.company}
                      </h3>
                      <p className="mt-1 font-label text-ink-soft">
                        {item.role}
                      </p>
                    </div>
                    <Stamp>
                      {item.start} – {item.end}
                    </Stamp>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-dashed border-ink/30 pt-5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-ink-soft"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent border border-ink"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.awards && item.awards.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-3 border-t border-dashed border-ink/30 pt-5">
                      {item.awards.map((award) => (
                        <Chip key={award} active>
                          <Award className="h-3.5 w-3.5" strokeWidth={1.5} />
                          {award}
                        </Chip>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
