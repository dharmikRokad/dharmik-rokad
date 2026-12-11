import { Suspense } from "react";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/content/projects";
import { SITE_META } from "@/content/site";
import { Chip } from "@/components/ui/Chip";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Seam } from "@/components/ui/Seam";
import { PageTransition } from "@/components/motion/PageTransition";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const caseStudies = PROJECTS.filter((p) => p.hasCaseStudy);
  if (caseStudies.length === 0) {
    return [{ slug: "__none__" }];
  }
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case study not found" };
  return {
    title: project.title,
    description: project.outcome,
    openGraph: {
      title: `${project.title} · ${SITE_META.name}`,
      description: project.outcome,
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense
      fallback={
        <main className="pt-28 pb-24 md:pt-36">
          <div className="woven-container">
            <p className="font-label text-ink-soft">Loading case study…</p>
          </div>
        </main>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.hasCaseStudy) notFound();

  const mdxPath = path.join(process.cwd(), "content", "work", `${slug}.mdx`);
  if (!fs.existsSync(mdxPath)) notFound();
  const source = fs.readFileSync(mdxPath, "utf8");

  const nextProject = getNextProject(slug);
  const platformSummary =
    project.platformLinks?.map((l) => l.label).join(" / ") ?? "App";
  const primaryStoreLink = project.platformLinks?.find((l) => l.url)?.url;
  const nextPlatformSummary =
    nextProject.platformLinks?.map((l) => l.label).join(" / ") ?? "App";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.outcome,
    datePublished: String(project.year),
    author: {
      "@type": "Person",
      name: SITE_META.name,
    },
  };

  return (
    <PageTransition>
      <main className="pt-28 pb-24 md:pt-36">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <article className="woven-container">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-label text-ink-soft hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            Back to selected work
          </Link>

          <header
            data-stitch={`case-${project.slug}`}
            className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <Chip>Case {String(project.index).padStart(2, "0")}</Chip>
                <span className="font-label text-ink-soft">
                  {platformSummary} · {project.year}
                </span>
              </div>
              <h1 className="text-display mt-5 text-ink">{project.title}</h1>
              <p className="mt-5 max-w-2xl text-xl text-ink-soft">
                {project.outcome}
              </p>
            </div>

            {primaryStoreLink && (
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <a
                  href={primaryStoreLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 border border-ink bg-ink px-6 font-label text-bg transition-colors duration-200 hover:bg-accent hover:text-[#1B2A4A]"
                >
                  Open store listing
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            )}
          </header>

          <Seam className="my-12" />

          {/* Screens */}
          <section aria-label="App screens" className="mb-14">
            <p className="font-label text-ink-soft mb-6">Screens</p>
            <div className="flex flex-nowrap gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
              {project.screens.map((src, idx) => (
                <div
                  key={src}
                  className="w-[220px] sm:w-[240px] shrink-0 snap-start"
                >
                  <PhoneFrame label={`${project.title} screen ${idx + 1}`}>
                    <Image
                      src={src}
                      alt={`${project.title} screen ${idx + 1}`}
                      width={360}
                      height={760}
                      className="h-full w-full object-cover"
                    />
                  </PhoneFrame>
                </div>
              ))}
            </div>
          </section>

          {/* MDX narrative (Problem -> Role -> Hard problem -> Result -> Stack) */}
          <div className="max-w-3xl space-y-6 text-ink [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-ink [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-ink-soft [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_li]:text-ink-soft [&_strong]:text-ink">
            <MDXRemote source={source} />
          </div>

          <Seam className="my-16" />

          {/* Next project link */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-label text-ink-soft">Next project</p>
              <Link
                href={`/work/${nextProject.slug}`}
                className="mt-2 inline-flex items-center gap-3 font-display text-3xl text-ink hover:underline decoration-accent decoration-2 underline-offset-4 md:text-4xl"
              >
                {nextProject.title}
                <ArrowRight className="h-6 w-6" strokeWidth={1.5} />
              </Link>
            </div>
            <span className="font-label text-ink-soft">
              {String(nextProject.index).padStart(2, "0")} · {nextPlatformSummary}
            </span>
          </div>
        </article>
      </main>
    </PageTransition>
  );
}
