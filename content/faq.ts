export type FaqItem = {
  id: string;
  q: string;
  a: string;
};

export const FAQ_SECTION = {
  eyebrow: "FAQ",
  heading: "Practical answers before we start.",
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "pricing",
    q: "How is pricing structured?",
    a: "Projects are scoped into fixed-price milestones rather than open-ended hourly billing. Each milestone has a clear deliverable and sign-off before the next one begins.",
  },
  {
    id: "ownership",
    q: "Who owns the source code and store accounts?",
    a: "You do, 100%. All repositories, signing keys, Firebase/Supabase projects, and Play Store / App Store listings live under your organisation’s accounts from day one.",
  },
  {
    id: "timelines",
    q: "What are typical timelines?",
    a: "A focused MVP typically takes 4–8 weeks from signed scope to store-ready build. Targeted feature integrations or performance rescues usually ship in 1–3 weeks.",
  },
  {
    id: "support",
    q: "What happens after launch day?",
    a: "Every build includes a post-launch fix window with Crashlytics monitoring. Ongoing retainers for new features or OS updates are available if you want continued support.",
  },
  {
    id: "existing-code",
    q: "Can you work inside an existing Flutter codebase?",
    a: "Yes. I regularly step into existing repos to profile frame drops, untangle state bugs, upgrade Flutter SDK versions, or ship new modules without a full rewrite.",
  },
  {
    id: "get-started",
    q: "How do we get started?",
    a: "Send a short note using the form below with your stage and goal. We’ll schedule a 20-minute call, align on scope, and you’ll receive a written milestone plan.",
  },
];
