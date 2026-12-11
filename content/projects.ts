export type PlatformLink = {
  label: "Android" | "iOS" | "Web";
  url?: string;
};

export type Project = {
  slug: string;
  index: number;
  title: string;
  outcome: string;
  platformLinks?: PlatformLink[];
  tech: string[];
  year: number;
  cover: string;
  screens: string[];
  hasCaseStudy: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "my-streats",
    index: 1,
    title: "My Streats",
    outcome:
      "A UK street-food discovery app: vendors manage menus and push real-time offers, and shoppers collect NFC loyalty stamps.",
    platformLinks: [
      {
        label: "Android",
        url: "https://play.google.com/store/apps/details?id=com.myStreats.app",
      },
      { label: "iOS" },
    ],
    tech: ["Flutter", "Dart", "Firebase", "NFC", "Push Notifications"],
    year: 2025,
    cover: "/screens/my-streats-1.svg",
    screens: ["/screens/my-streats-1.svg"],
    hasCaseStudy: false,
  },
  {
    slug: "kulture-shock",
    index: 2,
    title: "Kulture Shock",
    outcome:
      "A social dating app built on live, game-based interactions instead of swiping, from elimination-style games to timed Quick Dates.",
    platformLinks: [
      {
        label: "Android",
        url: "https://play.google.com/store/apps/details?id=com.kultureshock.app",
      },
      { label: "iOS" },
    ],
    tech: ["Flutter", "Dart", "Agora", "Firebase", "In-app Purchase"],
    year: 2026,
    cover: "/screens/kulture-1.svg",
    screens: ["/screens/kulture-1.svg"],
    hasCaseStudy: false,
  },
  {
    slug: "fehres",
    index: 3,
    title: "Fehres",
    outcome:
      "An Arabic EPUB reader with highlighting, bookmarks, reviews and author follows, plus an ad-free in-app purchase.",
    platformLinks: [
      {
        label: "Android",
        url: "https://play.google.com/store/apps/details?id=com.fehres.app",
      },
    ],
    tech: ["Flutter", "Dart", "EPUB", "In-app Purchase", "Firebase"],
    year: 2024,
    cover: "/screens/fehres-1.svg",
    screens: ["/screens/fehres-1.svg", "/screens/fehres-2.svg"],
    hasCaseStudy: false,
  },
  {
    slug: "shopease",
    index: 4,
    title: "Shopease",
    outcome:
      "Shared family shopping lists built from QR scans and receipt scanning, with grocery and expense tracking in one app.",
    platformLinks: [
      {
        label: "Android",
        url: "https://play.google.com/store/apps/details?id=com.shopease.app",
      },
      { label: "iOS" },
    ],
    tech: ["Flutter", "Dart", "Supabase", "OCR / QR Scan"],
    year: 2024,
    cover: "/screens/shopease-1.svg",
    screens: ["/screens/shopease-1.svg"],
    hasCaseStudy: false,
  },
  {
    slug: "spotz-global",
    index: 5,
    title: "Spotz Global",
    outcome:
      "All-in-one lifestyle app that helps you move, eat, book, and pay—fast.",
    platformLinks: [
      {
        label: "Android",
        url: "https://play.google.com/store/apps/details?id=com.limitless.spotz",
      },
      { label: "iOS" },
    ],
    tech: ["Flutter", "Dart", "Stripe", "Firebase", "Maps"],
    year: 2026,
    cover: "/screens/spotz-global-1.svg",
    screens: ["/screens/spotz-global-1.svg"],
    hasCaseStudy: false,
  },
  {
    slug: "spotz-global",
    index: 5,
    title: "Spotz Global",
    outcome:
      "All-in-one lifestyle app that helps you move, eat, book, and pay—fast.",
    platformLinks: [
      {
        label: "Android",
        url: "https://play.google.com/store/apps/details?id=com.limitless.spotz",
      },
      { label: "iOS" },
    ],
    tech: ["Flutter", "Dart", "Stripe", "Firebase", "Maps"],
    year: 2026,
    cover: "/screens/spotz-global-1.svg",
    screens: ["/screens/spotz-global-1.svg"],
    hasCaseStudy: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const caseStudies = PROJECTS.filter((p) => p.hasCaseStudy);
  const pool = caseStudies.length > 0 ? caseStudies : PROJECTS;
  const idx = pool.findIndex((p) => p.slug === slug);
  if (idx === -1) return pool[0];
  return pool[(idx + 1) % pool.length];
}
