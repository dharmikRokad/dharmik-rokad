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
