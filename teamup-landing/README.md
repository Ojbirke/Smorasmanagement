# Teamup Landing Page

Premium marketing site for **Teamup** — a mobile app for discovering and joining
sports and outdoor activities near you.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- Framer Motion
- Lucide icons
- Self-hosted variable fonts (Schibsted Grotesk, Instrument Sans, Spline Sans Mono)

## Design system

Four desaturated Nordic tones form both the logo and the entire palette:

| Token  | Light     | Meaning            |
| ------ | --------- | ------------------ |
| spruce | `#2E6B60` | trust · primary    |
| fjord  | `#52829C` | movement           |
| sun    | `#D9A05B` | energy             |
| clay   | `#CE7B67` | community          |

All colors are CSS variables swapped under a `.dark` class (system preference
respected, user override stored in `localStorage`). The four-circle
"people converging" motif recurs as the logo, the map pins, avatar stacks and
the step-three illustration.

## Develop

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build
npm run preview  # serve the production build
```

## Accessibility & performance

- Semantic landmarks, skip link, labelled controls, `aria-expanded` accordion
- `prefers-reduced-motion` disables all decorative animation
- Dark and light mode with pre-paint theme script (no flash)
- ~122 kB gzipped JS, fonts subset to latin/latin-ext woff2
