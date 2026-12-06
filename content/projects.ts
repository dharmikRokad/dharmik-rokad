export type Project = {
  slug: string;
  index: number;
  title: string;
  outcome: string;
  platform: "Android" | "iOS" | "Both" | "Web";
  year: number;
  storeUrl?: string;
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
    platform: "Both",
    year: 2025,
    storeUrl: "https://play.google.com/store/apps/details?id=com.myStreats.app",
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
    platform: "Both",
    year: 2026,
    storeUrl: "https://play.google.com/store/apps/details?id=com.kultureshock.app",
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
    platform: "Android",
    year: 2024,
    storeUrl: "https://play.google.com/store/apps/details?id=com.fehres.app",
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
    platform: "Both",
    year: 2024,
    storeUrl: "https://play.google.com/store/apps/details?id=com.shopease.app",
    cover: "/screens/shopease-1.svg",
    screens: ["/screens/shopease-1.svg"],
    hasCaseStudy: false,
  },
  {
    slug: "spotz-global",
    index: 5,
    title: "Spotz Global",
    outcome: "All-in-one lifestyle app that helps you move, eat, book, and pay—fast.",
    platform: "Both",
    year: 2026,
    storeUrl: "https://play.google.com/store/apps/details?id=com.limitless.spotz",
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
