export type HeroSticker = {
  id: string;
  name: string;
  icon: string;
  darkIcon?: string;
  rotation: number;
};

export const HERO_STICKERS: HeroSticker[] = [
  { id: "flutter", name: "Flutter", icon: "/stickers/flutter.svg", rotation: -6 },
  { id: "dart", name: "Dart", icon: "/stickers/dart.svg", rotation: 5 },
  { id: "firebase", name: "Firebase", icon: "/stickers/firebase.svg", rotation: -4 },
  { id: "supabase", name: "Supabase", icon: "/stickers/supabase.svg", rotation: 7 },
  { id: "claude", name: "Claude", icon: "/stickers/claude.svg", rotation: -7 },
  { id: "antigravity", name: "Antigravity", icon: "/stickers/antigravity.svg", rotation: 4 },
  { id: "linear", name: "Linear", icon: "/stickers/linear.svg", rotation: -5 },
  { id: "jira", name: "Jira", icon: "/stickers/jira.svg", rotation: 6 },
  { id: "github", name: "GitHub", icon: "/stickers/github.svg", darkIcon: "/stickers/github-light.svg", rotation: -3 },
  { id: "javascript", name: "JavaScript", icon: "/stickers/javascript.svg", rotation: 5 },
  { id: "typescript", name: "TypeScript", icon: "/stickers/typescript.svg", rotation: -5 },
  { id: "kotlin", name: "Kotlin", icon: "/stickers/kotlin.svg", rotation: 6 },
  { id: "swift", name: "Swift", icon: "/stickers/swift.svg", rotation: -4 },
];

export const HERO_SPEC = {
  name: "Dharmik Rokad",
  availability: "Available for freelance projects",
  tagline: "Crafting Flutter apps that hold up after launch day.",
  supportingLine:
    "I partner with founders and product teams in Surat and worldwide to ship reliable Flutter apps—from first MVP to calm, crash-free scale.",
  primaryCta: "Let’s talk",
  secondaryCta: "See my work",
  scrollCue: "scroll",
  dragHint: "drag the stickers",
} as const;
