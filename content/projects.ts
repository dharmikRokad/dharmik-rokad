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
    slug: "fehres",
    index: 1,
    title: "Fehres",
    outcome:
      "Cut cold-start latency by 42% and rebuilt offline-first catalog sync for daily field teams.",
    platform: "Both",
    year: 2025,
    storeUrl: "https://play.google.com/store",
    cover: "/screens/fehres-1.svg",
    screens: ["/screens/fehres-1.svg", "/screens/fehres-2.svg"],
    hasCaseStudy: true,
  },
  {
    slug: "kulture-shock",
    index: 2,
    title: "Kulture Shock",
    outcome:
      "Shipped a creator discovery feed with instant audio-clip previews and zero-jank pagination.",
    platform: "Both",
    year: 2024,
    storeUrl: "https://play.google.com/store",
    cover: "/screens/kulture-1.svg",
    screens: ["/screens/kulture-1.svg"],
    hasCaseStudy: true,
  },
  {
    slug: "insida",
    index: 3,
    title: "Insida",
    outcome:
      "Unified booking, deep-linked invites, and real-time status updates in a single release.",
    platform: "Android",
    year: 2024,
    cover: "/screens/insida-1.svg",
    screens: ["/screens/insida-1.svg"],
    hasCaseStudy: true,
  },
  {
    slug: "discover-chat",
    index: 4,
    title: "Discover Chat",
    outcome:
      "Re-architected message queueing and push notifications to hold 99.6% crash-free sessions.",
    platform: "Both",
    year: 2024,
    cover: "/screens/discover-1.svg",
    screens: ["/screens/discover-1.svg"],
    hasCaseStudy: true,
  },
  {
    slug: "rootine",
    index: 5,
    title: "Rootine",
    outcome:
      "Personal habit and focus companion built with local-first streaks and calm daily check-ins.",
    platform: "Android",
    year: 2025,
    cover: "/screens/rootine-1.svg",
    screens: ["/screens/rootine-1.svg"],
    hasCaseStudy: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
