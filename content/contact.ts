const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@dharmikrokad.dev";
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/dharmik-rokad-775000272";
const GITHUB_URL = "https://github.com/dharmikrokad";

export const CONTACT_SECTION = {
  eyebrow: "Contact",
  heading: "Tell me where you are.",
  intro:
    "Share your stage, timeline, or role. No decks required—two clear paragraphs are plenty.",
  replySla: process.env.NEXT_PUBLIC_REPLY_SLA ?? "24 hours",
  successTitle: `Stitch complete — I’ll reply within ${
    process.env.NEXT_PUBLIC_REPLY_SLA ?? "24 hours"
  }.`,
  successBody:
    "Your note is in my inbox. I read every message myself and usually respond the same day.",
  projectTypes: [
    "MVP build",
    "Rescue & optimisation",
    "Specific feature",
    "Web app / admin panel",
    "Full-time / contract role",
  ],
  budgetRanges: [
    "Under $2k",
    "$2k – $5k",
    "$5k – $12k",
    "$12k+",
    "Full-time / Retainer",
  ],
  timelines: [
    "Right away",
    "Within 2–4 weeks",
    "Next quarter",
    "Flexible / Exploring",
  ],
  directLinks: [
    {
      id: "email",
      label: "Email",
      href: `mailto:${CONTACT_EMAIL}`,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: LINKEDIN_URL,
    },
    {
      id: "github",
      label: "GitHub",
      href: GITHUB_URL,
    },
  ],
} as const;

export const FOOTER_CONTENT = {
  copyright: "© 2026 · All rights reserved",
  builtWith: "Built with Next.js and GSAP",
  backToTopLabel: "Back to top",
} as const;
