export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
};

export const KIND_WORDS_SECTION = {
  eyebrow: "Kind words",
  heading: "Notes from people I’ve shipped with.",
  placeholder: {
    quote: "A page saved for a friend — your name here.",
    ctaLabel: "Worked with me? Leave a note.",
    ctaHref: "/#contact",
  },
} as const;

// Placeholder notes — replace with real client & teammate quotes before launch.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "note-1",
    name: "Aarav Mehta",
    role: "Founder",
    company: "Fehres (Placeholder)",
    quote:
      "Dharmik took our slow, fragile prototype and turned it into a calm, offline-first app our field team actually trusts every morning.",
  },
  {
    id: "note-2",
    name: "Neha Kulkarni",
    role: "Product Lead",
    company: "Daydreamsoft (Placeholder)",
    quote:
      "Weekly builds arrived like clockwork, edge cases were caught before QA, and his handover notes made maintenance effortless.",
  },
  {
    id: "note-3",
    name: "Rohan Desai",
    role: "Engineering Manager",
    company: "Studio Orbit (Placeholder)",
    quote:
      "Rare mix of product sense and Flutter depth—he untangled our state bugs in days without asking for a rewrite.",
  },
];
