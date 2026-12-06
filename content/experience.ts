export type Role = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string | "Present";
  bullets: string[];
  awards?: string[];
};

export type EducationItem = {
  id: string;
  title: string;
  institution: string;
  period: string;
  detail: string;
};

export const EXPERIENCE_HEADER = {
  eyebrow: "Experience",
  heading: "Where the craft was tested.",
  resumeLabel: "Download résumé",
  resumeHref: "/resume",
  portraitSrc: "/images/portrait.svg",
  portraitAlt: "Dharmik Rokad portrait",
} as const;

export const EXPERIENCE_ROLES: Role[] = [
  {
    id: "novicbase",
    company: "Novicbase",
    role: "Flutter Developer",
    start: "Jun 2025",
    end: "Present",
    bullets: [
      "Own end-to-end mobile architecture from API contract design through store release.",
      "Establish code-review checklists, release hygiene, and crash-triage workflows across client builds.",
      "Partner directly with founders to translate product goals into predictable sprint milestones.",
    ],
  },
  {
    id: "daydreamsoft",
    company: "Daydreamsoft Infotech LLP",
    role: "Flutter Developer",
    start: "Oct 2023",
    end: "May 2025",
    bullets: [
      "Built and maintained cross-platform client applications with a focus on frame stability and clean state.",
      "Mentored junior engineers on widget composition, debugging, and store deployment standards.",
      "Reduced recurring production regressions through structured QA handoffs and telemetry.",
    ],
    awards: ["Top Performer 2024", "Best Fresher 2023"],
  },
];

export const EDUCATION_SECTION = {
  eyebrow: "Education",
  heading: "Foundations & formal study.",
  items: [
    {
      id: "bsc-it",
      title: "B.Sc. Information Technology",
      institution: "Dr. Babasaheb Ambedkar Open University (BAOU)",
      period: "Final Year",
      detail:
        "Undergraduate computer science and software engineering coursework alongside full-time mobile delivery.",
    },
    {
      id: "rootine-fyp",
      title: "Final-Year Project — Rootine",
      institution: "BAOU · Capstone Build",
      period: "2025",
      detail:
        "Local-first habit and daily focus companion designed for zero-network startup and calm daily check-ins.",
    },
    {
      id: "ad-tech",
      title: "Master in Flutter Programme",
      institution: "AD Tech IT & Designing Institute",
      period: "Jun 2022 – May 2023",
      detail:
        "Intensive mobile engineering training covering Dart, custom rendering, state patterns, and REST/Firebase integration.",
    },
  ] satisfies EducationItem[],
};
