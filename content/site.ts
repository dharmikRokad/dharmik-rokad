export const SITE_META = {
  name: "Dharmik Rokad",
  title: "Dharmik Rokad — Flutter Developer",
  description:
    "Flutter apps that hold up after launch day. Mobile & web engineering from Surat, India.",
  url: "https://dharmikrokad.dev",
  loaderText: "Compiling…",
  hotReloadToast: "Hot reload ✓",
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "How I work", href: "/#how-i-work", sectionId: "how-i-work" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Toolbox", href: "/#toolbox", sectionId: "toolbox" },
  { label: "FAQ", href: "/#faq", sectionId: "faq" },
] as const;

export const NAV_CTA = {
  label: "Let’s talk",
  href: "/#contact",
} as const;

export type AudienceMode = "project" | "hiring";

export const HERO_CONTENT = {
  name: "Dharmik Rokad",
  availability: "Available for freelance projects",
  tagline: "Flutter apps that hold up after launch day.",
  toggles: [
    { id: "project" as const, label: "I have a project" },
    { id: "hiring" as const, label: "I’m hiring" },
  ],
  supportingLines: {
    project:
      "I partner with founders and product teams in Surat and worldwide to ship reliable Flutter apps—from first MVP to calm, crash-free scale.",
    hiring:
      "Flutter engineer focused on clean architecture, predictable state, and production reliability—ready to lead features or mentor a mobile squad.",
  },
  ctaLabel: "See my work",
  scrollCue: "scroll",
} as const;

export type ProofMetric = {
  id: string;
  value: number;
  suffix: string;
  label: string;
};

export const PROOF_METRICS: ProofMetric[] = [
  { id: "apps", value: 19, suffix: "+", label: "Production apps" },
  { id: "years", value: 3, suffix: "+", label: "Years of Flutter" },
  { id: "lead", value: 4, suffix: "", label: "Apps launched as lead" },
  { id: "team", value: 3, suffix: "", label: "Developers led" },
];

export type StartCard = {
  id: string;
  title: string;
  approach: string;
  projectTypeValue: string;
};

export const WHERE_TO_START = {
  eyebrow: "Where to start",
  heading: "Pick the thread that matches where you are.",
  cards: [
    {
      id: "mvp",
      title: "I have an idea",
      approach:
        "MVP build — scope the core loop, ship to TestFlight and Play Store internal testing in weekly milestones.",
      projectTypeValue: "MVP build",
    },
    {
      id: "rescue",
      title: "My app is slow or buggy",
      approach:
        "Rescue and optimisation — profile frame drops, untangle state bugs, and stabilise Crashlytics.",
      projectTypeValue: "Rescue & optimisation",
    },
    {
      id: "feature",
      title: "I need a specific feature",
      approach:
        "Targeted delivery — payments, deep links, push pipelines, or native platform channels wired cleanly.",
      projectTypeValue: "Specific feature",
    },
    {
      id: "web",
      title: "I need a web app or admin panel",
      approach:
        "Next.js and Supabase dashboards — fast internal tools and companion portals that share your backend.",
      projectTypeValue: "Web app / admin panel",
    },
  ] satisfies StartCard[],
  ctaLabel: "Talk about this",
} as const;

export type ProcessStep = {
  id: string;
  index: number;
  title: string;
  description: string;
  deliverable: string;
  detail: string;
};

export const PROCESS_SECTION = {
  eyebrow: "How I work",
  heading: "Four clear seams from idea to steady production.",
  steps: [
    {
      id: "scope",
      index: 1,
      title: "Scope",
      description:
        "We map the core user flows, edge cases, and backend contracts before a single widget is written.",
      deliverable: "What you hold at the end: a written scope and milestone estimate.",
      detail:
        "Every screen and integration is broken into testable deliverables so there are no surprise detours mid-build.",
    },
    {
      id: "build",
      index: 2,
      title: "Build",
      description:
        "Iterative Flutter development with clean state boundaries, automated checks, and steady progress demos.",
      deliverable: "What you hold at the end: a working build every week.",
      detail:
        "You test real builds on your own phone throughout the build, keeping feedback tight and grounded.",
    },
    {
      id: "ship",
      index: 3,
      title: "Ship",
      description:
        "Store assets, signing keys, release tracks, and review-guideline checks handled end to end.",
      deliverable: "What you hold at the end: a store-ready release.",
      detail:
        "Both Play Store and App Store submissions are prepared with clean release notes and staged rollouts.",
    },
    {
      id: "support",
      index: 4,
      title: "Support",
      description:
        "Post-launch telemetry, crash triage, and rapid patches while real users settle into the app.",
      deliverable: "What you hold at the end: crash monitoring and a fix window.",
      detail:
        "Launch day is the start of real-world feedback; I stay on hand to keep crash-free sessions high.",
    },
  ] satisfies ProcessStep[],
} as const;
