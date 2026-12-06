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
    name: "Maulik Patel",
    role: "Team Lead, Mobile",
    company: "Daydreamsoft LLP",
    quote:
      "He's the one key person on the team. Give him any task, no matter how hard or new, and he gets it done. He shares his knowledge freely, and helps everyone around him move forward.",
  },
  {
    id: "note-2",
    name: "Utsav Karkar",
    role: "Backend Developer",
    company: "Novicbase LLP",
    quote:
      "Weekly builds arrived like clockwork, edge cases were caught before QA, and his handover notes made maintenance effortless.",
  },
  {
    id: "note-3",
    name: "Rutu Hirapara",
    role: "CEO",
    company: "Novicbase",
    quote:
      "Dharmik worked with us as a Flutter Developer, building and maintaining mobile apps, troubleshooting technical issues, and collaborating with the development team. He performed his duties with professionalism, dedication, and a positive attitude, and we appreciate his valuable contributions to the organization.",
  },
];
