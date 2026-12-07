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
  id: "indopo",
  company: "Indopo Care",
  role: "Freelance Flutter Developer",
  start: "Sep 2026", // month and year you started
  end: "Dec 2026",
  bullets: [
    "Part of the core team from day one, taking the product from client discussions on the idea through to implementation.",
    "Built the partner app and the admin panel used to manage partners, working alongside a backend developer and a user-app developer.",
  ],
},
  {
  id: "novicbase",
  company: "Novicbase Pvt Ltd",
  role: "Flutter Developer",
  start: "Jun 2025",
  end: "Aug 2026",
  bullets: [
    "Led a team of developers across multiple mobile projects, overseeing task planning, execution and on-time delivery.",
    "Worked hands-on with ad integration and monetisation strategies across the team's apps.",
    "Contributed to the completion and launch of the team's applications.",
  ],
},
{
  id: "daydreamsoft",
  company: "Daydreamsoft Infotech LLP",
  role: "Flutter Developer",
  start: "Oct 2023",
  end: "May 2025",
  bullets: [
    "Delivered 10+ mobile apps end to end across Clean Architecture, MVVM and MVC codebases.",
    "Implemented payment integration, deep linking and real-time features in client apps.",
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
