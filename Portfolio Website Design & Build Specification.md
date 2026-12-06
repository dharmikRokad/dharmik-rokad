# Dharmik Rokad — Portfolio Website: Design & Build Specification

Concept: Woven · Version 1.0 · 6 Dec 2026 · For Dharmik and the developer building the site

## 1. Purpose and goals

One site, two audiences: (1) founders and small businesses who may hire Dharmik for Flutter app projects, and (2) recruiters and hiring managers for Flutter roles. The primary success action is a submitted contact form. Secondary actions are opening a case study and downloading the résumé.

**Success metrics:** contact-form conversion rate, case-study opens per visit, median scroll depth of 60% or more, and Lighthouse 95+ in all four categories on mobile.

**Tone:** calm, specific, craft-focused, first person, no buzzwords. **Look:** deliberately not template-like. No dark gradients, no glassmorphism, no stock icons, no stock photos.

## 2. The “say it once” rule

Every fact appears exactly once on the page. This table is the source of truth for where each piece of information lives.

| Information | Lives only in | Must not appear in |
| --- | --- | --- |
| Tagline, availability chip | Hero | Contact, footer |
| Numbers (production apps, years of Flutter, apps launched as lead, team size) | Proof strip | Hero, Experience, Work |
| Types of projects taken on | Where to start | Process, FAQ, Toolbox |
| Project names, outcomes, store links | Selected work | Experience |
| Tech stack and tools | Toolbox | Work rows, Where to start, Experience (case-study pages may list a stack) |
| Employers, dates, awards | Experience | Proof strip, Education |
| Degrees, final-year project | Education | Experience |
| Working method and phases | How I work | FAQ |
| Pricing, code ownership, timelines, post-launch support | FAQ | How I work |
| Email, WhatsApp, LinkedIn, GitHub | Contact | Nav, hero, footer |
| Résumé download | Experience header | Nav, Contact |

CTA wording is also unique: the nav button says “Let’s talk”, the hero button says “See my work”, and the contact section holds the only form. The duplicate sweep in section 10 is a launch gate.

## 3. Concept: Woven

Surat is India’s textile city, and a Flutter app is a tree of widgets. The portfolio is built as cloth: one continuous thread runs through the whole page and stitches each section to the next.

| Metaphor | Where it shows up |
| --- | --- |
| Thread | Scroll progress line on the left rail |
| Stitch | Section markers on the thread |
| Seam | Dashed dividers between content blocks |
| Weave | The card grid in Where to start |
| Widget tree | The Toolbox section |
| Hot reload | The theme-switch easter egg (press R) |

## 4. Design system

### 4.1 Colour tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| bg | #F4EFE6 (cotton) | #121A2E | Page background |
| surface | #EAE3D6 | #1B2A4A | Cards, rows |
| ink | #1B2A4A (indigo) | #F4EFE6 | Text, thread, borders |
| ink-soft | #3B4A6B | #B9C1D4 | Secondary text |
| accent | #E8A317 (marigold) | #E8A317 | Fills, active states, stitch nodes |
| flag | #B5402F (madder) | #D1634F | Tiny flags and errors only |

Contrast rule: marigold is never used as text on cotton. Text placed on a marigold fill is indigo. The single full-bleed indigo band on the page is the Contact section.

### 4.2 Typography

- Display: Young Serif. Headlines and large numerals.
- Body and UI: Hanken Grotesk.
- Labels and tags: JetBrains Mono, uppercase, letter-spacing 0.08em.
- All fonts are self-hosted via next/font with font-display: swap.
- Scale: display clamp(3rem, 8vw, 7.5rem); h2 clamp(2rem, 4vw, 3.5rem); body 1.0625rem / 1.6; label 0.75rem.

### 4.3 Layout and spacing

- 12-column grid, max width 1280px, gutter 24px.
- Desktop has a 64px left rail reserved for the thread. On mobile the rail shrinks to a 12px strip at the left edge.
- Spacing scale in multiples of 8px; section vertical padding 128px desktop, 72px mobile.
- Alignment is asymmetric and left-weighted, not centred hero stacks.

### 4.4 Core components

- **Button:** 48px tall, indigo fill with cotton text. Hover swaps to a marigold fill with indigo text over 200ms.
- **Chip:** pill, mono label, 1px indigo border.
- **Row / Card:** surface fill, 1px indigo border, no shadows. Cards sit on a dashed seam.
- **Stamp:** a small rotated (-4°) bordered date tag used in Experience, like a fabric label.
- **Stitch node:** 12px circle on the thread, hollow until its section is reached, then filled with marigold.
- **Phone frame:** flat, 2px indigo outline, no device brand details.

### 4.5 Imagery and icons

- Only real screenshots of real apps, placed inside the phone frame. No stock photography.
- Portrait: Dharmik’s photo in a circle ringed with a dashed stitch line (placed once, in Experience header).
- Icons: 1.5px outline set (Phosphor Light or Lucide), never filled.

## 5. Sitemap and page templates

- `/` — the single-page portfolio (section 6)
- `/work/[slug]` — case-study template
- `/resume` — printable résumé page with print stylesheet; the PDF is linked from Experience
- `/contact` — fallback page holding the same form for deep links
- `/404` — “Dropped stitch” page with the thread ending in a loose end and one link home
- `sitemap.xml`, `robots.txt`, Open Graph image

## 6. Section specifications (homepage, in order)

### 6.0 Loader

- **Purpose:** set the tone without blocking.
- **UI:** cotton screen, the thread draws left to right, mono line reads “Compiling…”.
- **Behaviour:** maximum 1.2s, plays once per session, skippable by click or key, skipped entirely under reduced motion.

### 6.1 Navigation

- **Content:** wordmark, links (Work, How I work, Experience, Toolbox, FAQ), and the “Let’s talk” button.
- **UI:** transparent bar, 72px tall, mono labels. On scroll it gains a cotton background and a seam line below.
- **Behaviour:** hides on scroll down, returns on scroll up. The active link is underlined with a marigold stitch. Links smooth-scroll to sections; “Let’s talk” scrolls to the Contact form and focuses the first field. Mobile: full-screen menu, large serif links, focus trapped while open.

### 6.2 Hero

- **Purpose:** state who he is and what he gives clients in five seconds.
- **Content:** name, tagline “Flutter apps that hold up after launch day.”, one supporting line, the availability chip (“Available for freelance projects”), the audience toggle, and the “See my work” button.
- **Layout:** left 7 columns of large serif type; right 5 columns hold a phone frame cycling through real app screens.
- **Behaviour:** the toggle “I’m hiring / I have a project” only reorders the supporting line and the order of Where to start versus Selected work. The phone cycles every 4s with a thread-stitch transition; hover pauses it and the dots let the visitor choose. A scroll cue (“scroll” with a descending thread) sits at the bottom.

### 6.3 Proof strip

- **Content:** four numbers: 19+ production apps, 3+ years of Flutter, 4 apps launched as lead, 3 developers led.
- **UI:** one row separated by seams, serif numerals, mono captions.
- **Behaviour:** numbers count up once when 60% visible.

### 6.4 Where to start

- **Purpose:** let a client self-select their situation (borrowed from hbolte.com).
- **Content:** four cards, each with a title, one-line approach, and a link.
  1. “I have an idea” → MVP build
  2. “My app is slow or buggy” → rescue and optimisation
  3. “I need a specific feature” → payments, deep links, native integrations
  4. “I need a web app or admin panel” → Next.js and Supabase dashboards
- **Layout:** 2×2 grid desktop, single column mobile.
- **Behaviour:** hover or tap expands a card in place (height animates) to reveal the approach and the link “Talk about this”. The link scrolls to the contact form and preselects the matching project type.

### 6.5 Selected work

- **Purpose:** the core proof.
- **Content:** 4–5 numbered rows (01–05). Each row: project name, one-line outcome, platform, year. Candidates: Fehres, Kulture Shock, Insida, Discover Chat, My Streats, Shopease, plus one personal build (Rootine or ARIA). Client work is shown only with the client’s permission.
- **Layout:** full-width list rows; large serif index number on the left.
- **Behaviour (desktop):** hovering a row shows a floating phone preview that follows the pointer with slight lag; other rows dim to 40%. **(Mobile):** each row becomes a card with one screenshot. Clicking a row opens `/work/[slug]`.
- **Case-study page template:** Problem → My role → Hard problem and how I solved it → Result → Screens → Stack (the only place a per-project stack may appear) → Next project link. The store link appears here and on the row, never in both on the home page.

### 6.6 How I work

- **Content:** four steps: Scope, Build, Ship, Support. Each has a two-line description and a “What you hold at the end” line (for example: a written scope and estimate; a working build every week; a store-ready release; crash monitoring and a fix window).
- **UI:** four stitch nodes on a horizontal seam; the thread continues vertically after.
- **Behaviour:** steps reveal sequentially as the section scrolls into view. Click a step to open its detail in place. No pricing or timelines here (those are in FAQ).

### 6.7 Experience

- **Content:** header with portrait and the single “Download résumé” link. Timeline entries: Novicbase (Jun 2025 – present), Daydreamsoft Infotech LLP (Oct 2023 – May 2025). Each has a stamp, role, and 2–3 outcome bullets that do not repeat the Proof strip or project names. Awards (Top Performer 2024, Best Fresher 2023) sit in the Daydreamsoft entry.
- **Behaviour:** entries unfold as you scroll; the thread passes through each date stamp.

### 6.8 Toolbox (widget tree)

- **Content:** the full stack, drawn as a collapsible tree: `MaterialApp` → Flutter → State management (BLoC, Riverpod) → Backend (Firebase, Supabase) → Quality (Crashlytics) → Web (Next.js) → Tooling.
- **Behaviour:** click a node to expand or collapse; keyboard arrows navigate (WAI-ARIA tree pattern). A search chip highlights matching nodes and dims the rest. Initially two levels are open.

### 6.9 Education

- **Content:** three compact cards: B.Sc. IT at BAOU (final year, with the Rootine final-year project), and the Master in Flutter programme at AD Tech IT & Designing Institute (Jun 2022 – May 2023).
- **Behaviour:** static, with a gentle fade-up on entry.

### 6.10 Kind words

- **Content:** until real testimonials exist, one placeholder card reading “A page saved for a friend — your name here” plus a link “Worked with me? Leave a note.” Later, LinkedIn recommendations and client quotes (name, role, company, one quote each).
- **Behaviour:** carousel only once there are three or more quotes; otherwise a static grid.

### 6.11 FAQ

- **Content:** pricing structure (milestone-based), who owns the code, typical timelines, post-launch support, working with existing code, how to get started. Answers are placeholders that Dharmik must confirm before launch.
- **Behaviour:** accordion; one answer open at a time; the open item is deep-linkable via `#faq-pricing`.

### 6.12 Contact and footer

- **UI:** the single full-bleed indigo band. Large serif headline “Tell me where you are.”
- **Form fields:** name, email, project type (matches the four Where to start options), budget range, timeline, message. Honeypot plus Turnstile.
- **Direct contact:** email, WhatsApp, LinkedIn (linkedin.com/in/dharmik-rokad-775000272), GitHub. These live here only.
- **Behaviour:** inline validation on blur; on success the thread draws a final stitch and the message changes to “Stitch complete — I’ll reply within \[X\] hours.” Errors show in madder red with plain-language text.
- **Footer:** copyright, “Built with Next.js and GSAP”, and a back-to-top stitch. Nothing else.

## 7. Interaction plan

Easing defaults: entrances power3.out, 0.6–0.9s; hovers 200ms ease-out; scroll triggers start at “top 80%”; stagger 0.06s. One signature moment per section, no parallax.

| ID | Trigger | Behaviour | Fallback |
| --- | --- | --- | --- |
| I-01 Loader | First visit per session | Thread draws, text fades, page reveals with a clip-path wipe | Skipped under reduced motion |
| I-02 Thread rail | Scroll | SVG line fills top-to-bottom, scrubbed to scroll progress | Static full line |
| I-03 Stitch nodes | Section enters viewport | Node fills with marigold, scale pulse 1→1.3→1 | Filled instantly |
| I-04 Needle cursor | Pointer move (fine pointers only) | 8px dot follows with 0.15s lag; grows to 40px over interactive elements | Disabled on touch |
| I-05 Hero phone | Auto 4s / dot click | Screens swap with thread-stitch wipe; hover pauses | First screen only |
| I-06 Audience toggle | Click | Swaps supporting line and reorders two sections with a fade | Same, without animation |
| I-07 Count-up | 60% visible | Numbers animate from 0 over 1.2s, once | Final values shown |
| I-08 Card expand | Hover / tap | Height animates 300ms; link fades in | Expanded by default |
| I-09 Work preview | Row hover | Floating phone follows pointer; siblings dim | Cards with images |
| I-10 Section reveals | Scroll | Headings rise 24px and fade; content staggers | No movement, instant |
| I-11 Tree toggle | Click / arrows | Branch height animates 250ms | Instant |
| I-12 Accordion | Click | Height animates 250ms, icon rotates | Instant |
| I-13 Form success | Submit OK | Final thread stitch draws, message swaps | Text swap only |
| I-14 Hot reload | Press R (desktop, focus not in a field) | Circular clip-path ripple from the pointer swaps light and dark theme (700ms); a small “Hot reload ✓” toast appears | Theme toggle button in Contact area is not added (duplicate); R is the only entry, plus `prefers-color-scheme` on first load |
| I-15 Page transition | Open case study | 300ms crossfade; the thread persists in the layout | Instant navigation |
| I-16 Reduced motion | `prefers-reduced-motion` | All of the above degrade to the fallback column | — |

## 8. Developer build guide

### 8.1 Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS with design tokens as CSS variables on `:root` and `[data-theme=dark]`
- GSAP + ScrollTrigger, imported per component (dynamic import) so unused plugins are never shipped
- MDX for case studies; typed JSON/TS files for all other content
- Form: Next.js route handler, Resend for email, Cloudflare Turnstile for spam, optional Supabase table for storing leads
- Hosting: Vercel; analytics: Plausible or Vercel Analytics

### 8.2 Repository layout

```
/app
  layout.tsx            fonts, theme, ThreadRail, Cursor
  page.tsx              composes sections in order
  work/[slug]/page.tsx  case-study template
  resume/page.tsx
  contact/page.tsx
  api/contact/route.ts
/components
  sections/             Hero, ProofStrip, WhereToStart, SelectedWork, Process,
                        Experience, Toolbox, Education, KindWords, Faq, Contact
  ui/                   Button, Chip, Stamp, StitchNode, PhoneFrame, Seam
  motion/               ThreadRail, NeedleCursor, Reveal, CountUp, HotReload
/content
  site.ts  projects.ts  experience.ts  toolbox.ts  faq.ts  testimonials.ts
  work/*.mdx
/styles/tokens.css
```

### 8.3 Content model

All copy lives in `/content`, never inside components, so the “say it once” rule can be checked by reading these files.

```ts
type Project = {
  slug: string; index: number; title: string; outcome: string;
  platform: 'Android' | 'iOS' | 'Both' | 'Web'; year: number;
  storeUrl?: string; cover: string; previewVideo?: string; hasCaseStudy: boolean;
}
type Role = { company: string; role: string; start: string; end: string | 'Present'; bullets: string[]; awards?: string[] }
type ToolNode = { id: string; label: string; children?: ToolNode[] }
type Faq = { id: string; q: string; a: string }
```

### 8.4 Thread rail (key piece)

1. A fixed-position SVG in the left rail holds one vertical path.
2. Path length is set with `stroke-dasharray`; `stroke-dashoffset` is scrubbed with a ScrollTrigger tied to the document scroll (scrub: 0.3).
3. Stitch nodes are absolutely positioned DOM elements; their y-positions are read from each `section[data-stitch]` offset and recalculated with a ResizeObserver on layout change.
4. Each node has its own ScrollTrigger (start “top 60%”) that adds the `is-reached` class.
5. On mobile the same component renders at 12px width with nodes hidden.

### 8.5 Hot reload (easter egg)

- Global `keydown` listener for `r`, ignored when `event.target` is an input, textarea, select, or contenteditable, and when modifier keys are pressed.
- Create a full-screen overlay with a CSS `clip-path: circle(0 at x y)`, animate to full with GSAP, flip `data-theme` on `<html>` at the midpoint, then remove the overlay.
- Persist the choice in localStorage; first load follows `prefers-color-scheme`.

### 8.6 Contact pipeline

- Client validates with Zod; server revalidates.
- Honeypot field plus Turnstile token verified server-side.
- Route handler sends an email via Resend to Dharmik and stores the lead in Supabase (optional).
- Rate limit: 5 requests per IP per hour.
- Responses are JSON with field-level errors; the UI shows them inline.

### 8.7 Performance budget

- LCP under 2.0s on a mid-range phone over 4G; CLS under 0.05; INP under 200ms.
- Initial JS under 170KB gzipped; GSAP plugins loaded only on first use.
- Phone previews are short WebM/MP4 loops under 400KB each or image sequences; lazy-load below the fold; `next/image` everywhere with explicit width and height.

### 8.8 SEO

- Unique title and meta description per route; Open Graph and Twitter images.
- JSON-LD `Person` on the home page and `CreativeWork` on case studies.
- Semantic headings (one `h1`, `h2` per section), clean slugs, sitemap and robots.

### 8.9 Accessibility

- WCAG 2.2 AA. Visible 2px focus ring in marigold with indigo offset.
- “Skip to content” link first in the tab order.
- Toolbox follows the ARIA tree pattern; FAQ follows the accordion pattern.
- The thread, cursor, and stitch nodes are `aria-hidden`.
- Every animation has a reduced-motion fallback (table in section 7).

### 8.10 Analytics events

`cta_nav_talk`, `cta_hero_work`, `card_expand` (with card id), `work_row_open` (slug), `faq_open` (id), `form_start`, `form_submit`, `form_error`, `resume_download`, `hot_reload_used`.

## 9. Responsive behaviour

| Breakpoint | Changes |
| --- | --- |
| ≥1280 | Full layout, needle cursor, floating work preview |
| 1024–1279 | Same layout, 12-column grid reduces gutters to 20px |
| 768–1023 | Hero stacks (phone below text); Where to start stays 2×2; preview becomes inline images |
| <768 | Single column; thread rail becomes 12px strip; mobile menu; tap-to-expand cards; no cursor or hot-reload key |

## 10. QA and acceptance

**Duplicate sweep (launch gate):** search the built page text for each fact in section 2’s table and confirm it appears once. Also check that no phrase repeats across sections, that the résumé link and the four contact channels each appear once, and that case-study stacks do not appear on the home page.

**Acceptance criteria:**

- All 13 section blocks render in the specified order and match the token system.
- Every interaction in section 7 works, and every one has a working reduced-motion fallback.
- Lighthouse mobile score of 95+ in performance, accessibility, best practices, and SEO.
- Keyboard-only navigation reaches every control; screen-reader pass on nav, tree, FAQ, and form.
- Tested on latest Chrome, Safari (iOS and macOS), Firefox, and a mid-range Android device.
- The form delivers an email and shows correct success and error states.

## 11. Build phases

1. **Foundation:** tokens, fonts, layout, nav, thread rail, loader, theme.
2. **Core story:** Hero, Proof strip, Where to start, Selected work, and one complete case study.
3. **Depth:** How I work, Experience, Toolbox, Education, Kind words, FAQ.
4. **Conversion:** Contact form pipeline, analytics, 404, résumé page.
5. **Polish and launch:** hot-reload egg, reduced-motion pass, performance and accessibility audit, duplicate sweep, SEO, domain and deploy.

## 12. Inputs and open decisions (Dharmik)

1. Updated résumé (the last attachment did not arrive) and any changed roles or numbers.
2. Which projects are public-safe, with 2–3 screenshots each and Play Store links.
3. Permission and wording for any client names or quotes.
4. Photo or illustrated avatar.
5. Confirmed email, WhatsApp number, GitHub URL, and reply-time promise for the form.
6. Final FAQ answers (pricing model, code ownership, timelines, support).
7. Domain name.
8. Confirm the tagline wording.
