# Ember & Ash — Premium Restaurant Website

A frontend-only, production-ready website concept for a fictional live-fire
tasting house in Tribeca, New York. Built as a portfolio-grade showcase of
luxury restaurant web design — not a generic template.

## Design Concept: "Noir & Ember"

Instead of the typical gold-on-black fine-dining look, this design is built
around the literal sensory world of a live-fire kitchen: embers, smoke,
copper, and candlelight.

- **Signature element** — `EmberField`, a canvas-based particle system of
  rising embers that drifts behind the hero and several other sections,
  acting as connective visual tissue throughout the page.
- **Color** — charcoal-black / warm bone backgrounds with an aged-brass and
  ember-orange duotone accent system (see `tailwind.config.js`).
- **Type** — Fraunces (display serif) paired with Inter (body) and
  JetBrains Mono (used like a chef's ticket — course numbers, prices, labels).
- **Menu structure** — dishes are organized by actual tasting-menu course
  order (I–VII), not arbitrary numbering.

## Tech Stack

- React 19 + TypeScript
- Tailwind CSS 3 (dark mode via `class` strategy)
- Framer Motion (scroll reveals, parallax, layout animation, gestures)
- Lucide React (icon set, with a few custom social-brand SVGs since the
  installed lucide-react version ships without brand icons)
- Vite

## Getting Started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Project Structure

```
src/
  components/
    sections/    # one component per page section (Hero, Menu, Chefs, ...)
    ui/           # reusable primitives (Reveal, RippleButton, EmberField, ...)
  data/
    content.ts    # all copy, dish, chef, gallery, and testimonial data
  hooks/
    useTheme.tsx       # dark/light mode context + persistence
    useScroll.ts        # scroll position / progress hooks
    useInteractions.ts  # mouse parallax + animated counter hooks
  types/
    index.ts      # shared TypeScript interfaces
```

## Features

- Sticky navbar with animated full-screen mobile menu
- Dark/light theme toggle with localStorage persistence and smooth transition
- Parallax hero with floating dish imagery and live ember particle field
- Filterable, animated dish grid (category filters with layout animation)
- Animated statistics counters (about section)
- Icon-card grid, dining-experience showcase, chef cards with social links
- Masonry gallery with keyboard-accessible lightbox
- Auto-playing testimonial slider with manual controls
- Reservation and contact forms with floating labels and success states
  (frontend-only — forms simulate submission, no backend wired up)
- Scroll progress bar, back-to-top button, elegant loading screen
- Fully responsive from mobile through ultra-wide desktop
- Respects `prefers-reduced-motion`

## Notes

This is a frontend-only deliverable. Forms simulate success states but do
not send data anywhere — wire up your own backend/email service as needed.
Restaurant name, menu, and all photography sources are placeholder content
representative of the intended final design.
