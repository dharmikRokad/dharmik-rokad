import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import "@/styles/print.css";
import { SITE_META, PROOF_METRICS } from "@/content/site";
import { EDUCATION_SECTION, EXPERIENCE_ROLES } from "@/content/experience";
import { TOOLBOX_TREE } from "@/content/toolbox";
import { PROJECTS } from "@/content/projects";
import { PrintButton } from "@/components/ui/PrintButton";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Printable résumé for Dharmik Rokad, Flutter Developer.",
};

export default function ResumePage() {
  return (
    <PageTransition>
      <main className="pt-28 pb-20 md:pt-32">
        <div className="woven-container max-w-4xl">
          <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#experience"
              className="inline-flex items-center gap-2 font-label text-ink-soft hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Back to portfolio
            </Link>
            <PrintButton />
          </div>

          <article className="resume-sheet border border-ink bg-surface p-8 md:p-12">
            <header className="border-b border-dashed border-ink/40 pb-6">
              <h1 className="font-display text-4xl text-ink">
                {SITE_META.name}
              </h1>
              <p className="mt-1 font-label text-ink-soft">
                Flutter Developer · Surat, India ·
                linkedin.com/in/dharmik-rokad-775000272
              </p>
              <p className="mt-4 text-sm text-ink-soft">
                {PROOF_METRICS.map((m) => `${m.value}${m.suffix} ${m.label}`).join(
                  " · "
                )}
              </p>
            </header>

            <section className="mt-8">
              <h2 className="font-label text-ink">Experience</h2>
              <div className="mt-4 space-y-6">
                {EXPERIENCE_ROLES.map((role) => (
                  <div key={role.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl text-ink">
                        {role.role} — {role.company}
                      </h3>
                      <span className="font-label text-ink-soft">
                        {role.start} – {role.end}
                      </span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-soft">
                      {role.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    {role.awards && role.awards.length > 0 && (
                      <p className="mt-2 font-label text-ink">
                        Awards: {role.awards.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 border-t border-dashed border-ink/35 pt-6">
              <h2 className="font-label text-ink">Selected Projects</h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <strong className="text-ink">{p.title}</strong> (
                    {p.platformLinks?.map((l) => l.label).join(" / ") ?? "App"},{" "}
                    {p.year}) — {p.outcome}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8 border-t border-dashed border-ink/35 pt-6">
              <h2 className="font-label text-ink">Technical Stack</h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-ink-soft">
                {TOOLBOX_TREE.children?.map((cat) => (
                  <div key={cat.id}>
                    <strong className="text-ink">{cat.label}:</strong>{" "}
                    {cat.children?.map((c) => c.label).join(", ")}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 border-t border-dashed border-ink/35 pt-6">
              <h2 className="font-label text-ink">Education</h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {EDUCATION_SECTION.items.map((edu) => (
                  <li key={edu.id}>
                    <strong className="text-ink">{edu.title}</strong> —{" "}
                    {edu.institution} ({edu.period})
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </main>
    </PageTransition>
  );
}
