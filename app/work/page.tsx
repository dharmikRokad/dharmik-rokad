import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { Chip } from "@/components/ui/Chip";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "All Work",
  description: "Full archive of shipped Flutter and web projects.",
};

export default function AllWorkPage() {
  return (
    <PageTransition>
      <main className="pt-28 pb-24 md:pt-36">
        <div className="woven-container">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-label text-ink-soft hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            Back to portfolio
          </Link>

          <header className="mt-8">
            <p className="font-label text-ink-soft">Archive</p>
            <h1 className="text-display mt-3 text-ink">All shipped work</h1>
          </header>

          <div className="mt-14 space-y-12 border-t border-dashed border-ink/35 pt-12">
            {PROJECTS.map((project) => {
              const links =
                project.platformLinks && project.platformLinks.length > 0
                  ? project.platformLinks
                  : [{ label: project.platform, url: project.storeUrl }];

              return (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 items-center gap-8 border border-ink bg-surface p-6 md:p-10 lg:grid-cols-12"
                >
                  <div className="flex justify-center lg:col-span-4 lg:justify-start">
                    <div className="w-[180px] sm:w-[200px]">
                      <PhoneFrame label={`${project.title} preview`}>
                        <Image
                          src={project.cover}
                          alt={`${project.title} mobile screen`}
                          width={360}
                          height={760}
                          className="h-full w-full object-cover"
                        />
                      </PhoneFrame>
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-3 font-label text-ink-soft">
                      <span>{String(project.index).padStart(2, "0")}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>

                    {project.hasCaseStudy ? (
                      <h2 className="mt-3">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-2 font-display text-3xl text-ink hover:underline decoration-accent decoration-2 underline-offset-4"
                        >
                          {project.title}
                          <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
                        </Link>
                      </h2>
                    ) : (
                      <h2 className="font-display mt-3 text-3xl text-ink">
                        {project.title}
                      </h2>
                    )}

                    <p className="mt-3 text-ink-soft">{project.outcome}</p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {links.map((item) =>
                        item.url ? (
                          <a
                            key={item.label}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-ink bg-bg px-3.5 py-1.5 font-label text-ink hover:bg-accent hover:text-[#1B2A4A] transition-colors"
                          >
                            {item.label}
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              strokeWidth={1.5}
                            />
                          </a>
                        ) : (
                          <span
                            key={item.label}
                            className="inline-flex items-center border border-ink/40 px-3.5 py-1.5 font-label text-ink-soft"
                          >
                            {item.label}
                          </span>
                        )
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
