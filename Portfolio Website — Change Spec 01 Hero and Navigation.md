# Portfolio Website — Change Spec 01: Hero and Navigation

Amends the Design & Build Specification v1.0 · Change set 1 · 6 Dec 2026 · For Dharmik and the developer

## 1. Summary of changes

| # | Change | v1.0 sections affected |
| --- | --- | --- |
| 1 | Remove the phone mockup from the hero | 6.2, 7 (I-05) |
| 2 | Add a ring of draggable skill stickers to the hero (inspired by the sticker ring on yl0.me) | 6.2, 7, 8, 9 |
| 3 | Rebuild the navigation to match yl0.me: a minimal list of lowercase text links | 6.1 |
| 4 | Remove the wordmark/name from the nav and place Dharmik’s name in the hero | 6.1, 6.2 |
| 5 | Remove the “Let’s talk” button from the nav and place it in the hero | 6.1, 6.2, 8.10 |

Everything not listed here is unchanged from v1.0.

**Note on the reference:** the nav description below is based on the text structure of yl0.me, which shows a short list of lowercase links (home, projects, experience, blog) with no button. Exact placement, spacing and hover styling could not be read from the page text, so the developer should open yl0.me in a browser and match those details; this spec defines sensible defaults.

## 2. Impact on the “say it once” rule

Three consequences need a decision, and the recommended answer is built into the rest of this spec.

| Topic | Change | Resolution |
| --- | --- | --- |
| Name | Moves from the nav to the hero | The name appears once, as the hero h1. The footer copyright line reads “© 2026 · All rights reserved” with no name. |
| Primary CTA | “Let’s talk” moves from the nav to the hero | Hero holds both buttons: “Let’s talk” (primary) and “See my work” (secondary). The nav has no button. |
| Skill icons | The hero now shows tech icons, and the Toolbox lists the stack | Deliberate exception: hero stickers are icon art only, with no visible text labels and no claims. The Toolbox section remains the only place that names and organises the full stack. |
| Portrait | Becomes the hero centrepiece | The portrait moves out of the Experience header (v1.0 6.7) so it appears once, in the hero. |

If the exception for icons is not acceptable, the alternative is to remove the Toolbox section and let the stickers carry the stack. This is not recommended because recruiters scan for exact keywords.

## 3. Navigation (replaces v1.0 6.1)

**Content:** four lowercase text links: home, work, experience, toolbox. Nothing else: no name, no logo, no button. The remaining sections (How I work, Education, Kind words, FAQ, Contact) are reached by scrolling or through the hero buttons.

**UI:**

- A small, fixed, left-aligned row in JetBrains Mono, lowercase, 14px, 24px gaps, 32px from the top and aligned with the content edge to the right of the thread rail.
- Fully transparent at the top of the page. After 80px of scroll it gains a cotton background at 92% opacity, with a 1px dashed seam underneath.
- The active link has a 2px marigold stitch underline (a dashed line that draws in over 200ms). Inactive links use ink-soft; hover changes the colour to ink.

**Behaviour:**

- Clicking a link smooth-scrolls to its section (offset by the nav height). Active state follows scroll position using IntersectionObserver.
- The nav hides on scroll down and returns on scroll up (unchanged from v1.0).
- Mobile: the same four links stay visible as a horizontal row (they are short), with no hamburger menu; if width is under 340px they scroll horizontally. This replaces the full-screen menu in v1.0.
- A “Skip to content” link remains first in the tab order.

## 4. Hero (replaces v1.0 6.2)

**Purpose:** in five seconds, show who he is, what clients get, and how to start a conversation, with something playful to touch.

### 4.1 Layout

**Desktop (1024px and up):** 100svh tall, 12-column grid.

- Columns 1–7: hero details, vertically centred.
- Columns 8–12: the sticker zone, with the portrait at its centre.
- The scroll cue sits at the bottom of the details column.

**Mobile:** single column. Order: sticker zone (about 320px tall), then details, then the scroll cue.

### 4.2 Hero details (top to bottom)

1. Availability chip: “Available for freelance projects”.
2. h1: Dharmik Rokad, in the display type size.
3. Tagline: “Flutter apps that hold up after launch day.”
4. One supporting line (changes with the audience toggle).
5. Button row: “Let’s talk” (primary, indigo fill) and “See my work” (secondary, outlined).
6. Audience toggle: “I’m hiring / I have a project”, small, below the buttons.
7. Scroll cue: “scroll” with a descending thread.

### 4.3 Button behaviour

- **Let’s talk:** smooth-scrolls to the Contact form and moves focus to the first field. Analytics event `cta_hero_talk` (replaces `cta_nav_talk`).
- **See my work:** smooth-scrolls to Selected work.
- The audience toggle still only changes the supporting line and the order of Where to start and Selected work.

### 4.4 Entrance sequence (after the loader)

Chip fades in, name rises 24px, tagline and line follow (0.06s stagger), buttons fade in, then the stickers drop into the ring one by one (section 5.2). Total under 1.4s. Reduced motion: everything appears immediately.

## 5. Sticker ring (new)

### 5.1 Visual design

- **Centrepiece:** the portrait, 260px wide on desktop and 180px on mobile, cropped to a circle with a dashed marigold stitch ring.
- **Stickers:** 10 woven-patch style stickers, 72px on desktop and 56px on mobile, rounded squares with a 2px indigo outline, no shadows at rest, and a hard 4px offset shadow while held. Fills alternate between surface, cotton and marigold. Each icon is a flat, single-colour indigo mark.
- **Resting layout:** stickers sit on an ellipse around the portrait (desktop radius about 220px by 190px; mobile about 130px by 120px), each rotated by a fixed random angle between -8° and 8°.
- **Suggested icons:** Flutter, Dart, Firebase, Supabase, Riverpod, BLoC, Next.js, Swift, Kotlin, Crashlytics. Use official marks where licences allow, otherwise redraw simplified versions.
- **Tethers:** a thin dashed indigo thread connects each sticker to its home point on the ring. It stretches while the sticker is dragged and relaxes when it returns, which ties into the Woven concept.
- **Hint:** the mono caption “drag the stickers” appears under the ring and fades out permanently (session) after the first drag. Hidden on touch devices if the first interaction has already happened.

### 5.2 Interaction design

| State | Behaviour |
| --- | --- |
| Entrance | Stickers fall from above the zone to their home points with a slight bounce, staggered 0.08s |
| Idle | Each sticker’s home point drifts ±6px on a slow sine (3–5s, random phase), so the ring breathes |
| Hover (fine pointer) | Cursor becomes grab; sticker lifts 2px and straightens to 0° |
| Pick up | Scale 1.08, hard offset shadow, brought to the front, cursor becomes grabbing |
| Drag | Sticker follows the pointer with a soft spring; neighbours get pushed on collision; the tether stretches |
| Release | The sticker keeps the pointer’s velocity (capped) and flies, bounces off other stickers, the portrait and the zone edge, then a spring pulls it back to its home point (about 1.5s with a small overshoot) |
| Idle after play | The ring re-forms on its own; no manual reset needed |

Other rules:

- Dragging is limited to the sticker zone plus 40px overflow, so stickers never cover the name, tagline or buttons.
- Only the stickers capture pointer events; the portrait and the rest of the hero never block scrolling.
- Touch: the stickers use `touch-action: none` so a finger drag moves the sticker, while swiping anywhere else scrolls the page normally.

### 5.3 Accessibility and fallbacks

- The zone has an `aria-label` of “Skill stickers (decorative, draggable)”. Each sticker is a focusable button with an accessible name of its technology.
- Keyboard: arrow keys nudge a focused sticker by 16px; Enter gives it a small toss; it springs back on blur.
- `prefers-reduced-motion`: no entrance fall, no idle drift, reduced throw velocity, and a stronger spring. Stickers remain draggable because the user starts that motion.
- No JavaScript or before hydration: the stickers render statically on the ring in HTML/CSS.

## 6. Interaction plan changes (amends v1.0 section 7)

| ID | Change |
| --- | --- |
| I-05 Hero phone | **Removed** |
| I-04 Needle cursor | Hides over stickers and uses the native grab and grabbing cursors there |
| I-17 Sticker drag and throw | **New.** Section 5.2 |
| I-18 Thread tethers | **New.** SVG lines from each home point to its sticker, updated every frame while the physics engine is awake |
| I-19 Hero entrance | **New.** Section 4.4 |
| I-06 Audience toggle | Unchanged, now sits under the buttons in the hero |
| I-16 Reduced motion | Extended with the sticker rules in 5.3 |

## 7. Developer build notes

### 7.1 Dependencies

- **Recommended:** `matter-js` for the 2D physics (bodies, collisions, springs). Load it dynamically after first paint (`requestIdleCallback`) so it does not affect LCP; the static ring is already visible.
- **Lighter fallback if the JS budget is tight:** GSAP Draggable with the Inertia plugin, with no sticker-to-sticker collisions.

### 7.2 Files and components

```
/components/sections/Hero.tsx          layout, copy, buttons, toggle
/components/motion/StickerRing.tsx    DOM stickers, tethers, physics
/components/motion/useStickerPhysics.ts
/content/hero.ts                      tagline, supporting lines, sticker list
/components/ui/Nav.tsx                rebuilt (text links only)
/public/stickers/*.svg                10 icon files
/public/portrait.webp                 hero portrait
```

Remove the hero phone cycling component. The phone frame component stays because Selected work still uses it.

### 7.3 Content file

```ts
export const heroStickers = [
  { id: 'flutter', name: 'Flutter', icon: '/stickers/flutter.svg', fill: 'surface' },
  { id: 'dart', name: 'Dart', icon: '/stickers/dart.svg', fill: 'marigold' },
  // ... 10 in total
]
```

### 7.4 Physics approach

1. Render each sticker as a DOM `<button>` positioned with `transform: translate3d()`. Do not use canvas; this keeps focus, accessibility and crisp SVG.
2. Create the physics world with zero gravity. Each sticker is a circle body (radius half its size). Add a static circle for the portrait and four static walls around the zone (zone rectangle plus 40px).
3. Give each body a spring constraint to a fixed home point: length 0, stiffness about 0.0015, damping about 0.08. This provides the return-to-ring behaviour without timers.
4. On `pointerdown` on a sticker: `setPointerCapture`, create a temporary constraint between the pointer position and the body (stiffness about 0.2). On `pointermove` update the anchor. On `pointerup` remove it and apply the tracked release velocity, capped to a maximum so stickers never leave the zone.
5. Run the engine on `requestAnimationFrame` only while the hero is in the viewport (IntersectionObserver) and any body is awake; sleep otherwise. Each tick writes transforms to the DOM and updates the tether line endpoints.
6. Restitution about 0.55, air friction about 0.04. Tune by feel; keep these in a single config object at the top of the hook.
7. Idle drift: oscillate each home point by ±6px using a sine with a random phase; disabled under reduced motion.
8. Recalculate home points and walls on resize with a ResizeObserver.

### 7.5 Performance and quality

- The h1 text is now the LCP element, which is lighter than the phone video in v1.0.
- Total sticker SVGs under 30KB; portrait under 120KB (WebP, `next/image`, priority).
- Physics code stays out of the initial bundle.
- Pause everything when the tab is hidden.

### 7.6 Analytics

Add `sticker_drag` (once per session, with sticker id), `sticker_throw_count` (count at page leave), and rename `cta_nav_talk` to `cta_hero_talk`.

## 8. Responsive behaviour

| Breakpoint | Hero | Nav |
| --- | --- | --- |
| 1280px and up | Two-column hero, 72px stickers, full ring | Fixed text-link row |
| 1024–1279px | Same, ring radius scaled by 0.85 | Same |
| 768–1023px | Stacked: ring on top (280px zone), details below | Same |
| Below 768px | Stacked, 56px stickers, ring radius about 130px, drag hint hidden after first touch | Same four links in a row; scrolls horizontally under 340px |

## 9. Acceptance criteria

- The hero contains no phone mockup; the Selected work section’s phone previews still work.
- The nav shows only home, work, experience, toolbox as lowercase text links; there is no name and no button.
- The name appears once on the page (hero h1); “Let’s talk” appears once (hero); the footer line contains no name.
- All 10 stickers can be dragged, thrown, collide with each other and the portrait, stay inside the zone, and return to the ring within about 2 seconds.
- Page scrolling is never blocked by the sticker zone on touch devices.
- Keyboard users can reach every sticker, nudge it, and tab away.
- Reduced-motion users see a static ring and the simplified drag behaviour.
- Lighthouse mobile performance stays at or above 95, with the physics bundle loaded after first paint.

## 10. Open questions for Dharmik

1. Portrait: is there a photo you want in the ring? If not, the fallback centrepiece is an illustrated avatar or a needle-and-thread mark.
2. Confirm the 10 stickers, or swap any (for example GoRouter, Branch.io).
3. Confirm the four nav links, or replace “toolbox” with another section.
4. Keep the exception for hero sticker icons, or drop the Toolbox section instead?
