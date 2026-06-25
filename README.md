# HighPeaks Pakistan — Tour & Travel App

A fully responsive, static travel website for Northern Pakistan built with **React + Vite**.  
Converted from 5 Stitch-generated HTML screens into a production-ready React application.

---

## Tech Stack

| Tool | Version |
|------|---------|
| React | 18.3 |
| React Router DOM | 6.27 |
| Vite | 6 |
| CSS Modules (component-scoped CSS) | — |

No CSS frameworks, no UI libraries — all styles are hand-written to match the original designs.

---

## Project Structure

```
tour-travel-app/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── assets/               # (place local images here if needed)
│   │
│   ├── data/                 # Static data files (single source of truth)
│   │   ├── destinations.js   # All destination & featured destination data
│   │   ├── packages.js       # Full packages + featured packages data
│   │   └── testimonials.js   # Testimonials, stats, team members, pillars
│   │
│   ├── components/           # Reusable components
│   │   ├── Navbar/           # Sticky top nav with mobile drawer
│   │   ├── Footer/           # 4-column footer (full) or centered (simple)
│   │   ├── Hero/             # Full-viewport hero with overlay variants
│   │   ├── DestinationCard/  # 'grid' (Destinations page) or 'strip' (Home)
│   │   ├── PackageCard/      # 'horizontal' (Packages) or 'vertical' (Home)
│   │   ├── TestimonialCard/  # Customer quote card
│   │   ├── SectionTitle/     # Eyebrow + heading + subtitle block
│   │   ├── Button/           # Reusable CTA button
│   │   └── StatsBar/         # Row of achievement stats
│   │
│   ├── pages/                # Route-level page components
│   │   ├── Home.jsx / .css
│   │   ├── Destinations.jsx / .css
│   │   ├── Packages.jsx / .css
│   │   ├── About.jsx / .css
│   │   └── Contact.jsx / .css
│   │
│   ├── styles/
│   │   └── global.css        # Design tokens, resets, utility classes
│   │
│   ├── App.jsx               # Router + prop drilling root
│   └── main.jsx              # React DOM entry point
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Props Drilling Architecture

Data flows **top-down** from `App.jsx` → Page → Section → Card:

```
App.jsx  (imports all data)
  │
  ├─► Home.jsx          (featuredDestinations, featuredPackages, testimonials, stats)
  │     ├─► StatsBar       (stats[])
  │     ├─► DestinationCard (destination) × 5   ← strip variant
  │     ├─► PackageCard     (pkg)         × 3   ← vertical variant
  │     └─► TestimonialCard (testimonial) × 3
  │
  ├─► Destinations.jsx  (destinations[])
  │     └─► DestinationCard (destination) × 6   ← grid variant
  │
  ├─► Packages.jsx      (packages[])
  │     └─► PackageCard     (pkg)         × 4   ← horizontal variant
  │
  ├─► About.jsx         (teamMembers[], pillars[])
  │     ├─► SectionTitle  (title, eyebrow, subtitle)
  │     └─► [team cards rendered inline using teamMembers prop]
  │
  └─► Contact.jsx       (no data props — self-contained form)
```

---

## Reusable Components

### `<Navbar />`
- Sticky, scroll-aware nav with blur backdrop
- Active route highlighting via `NavLink`
- Responsive mobile drawer with hamburger toggle

### `<Footer variant="full" | "simple" />`
- `full` — 4-column grid: brand, destinations, quick links, newsletter
- `simple` — centered layout for lighter pages

### `<Hero />`
Props: `title`, `subtitle`, `image`, `eyebrow`, `primaryCta`, `secondaryCta`, `overlay`, `height`, `children`  
Overlay variants: `gradient-bottom`, `gradient-right`, `dark`  
Accepts a `children` slot for the search bar on Home.

### `<DestinationCard variant="grid" | "strip" />`
- `grid` — tall card with price badge, meta row, CTA button (Destinations page)
- `strip` — narrow tall card with name overlay (Home featured row)

### `<PackageCard variant="horizontal" | "vertical" />`
- `horizontal` — image left, details right with feature list (Packages page)
- `vertical` — image top, body below with rating + difficulty (Home featured)

### `<TestimonialCard />`
Customer quote card with decorative quote mark, avatar, name, location, and tour.

### `<SectionTitle />`
Props: `eyebrow`, `title`, `subtitle`, `align` (`left`|`center`), `light` (boolean for dark bg)

### `<Button />`
Props: `variant` (`primary`|`secondary`|`ghost`|`outline`), `size`, `rounded`, `icon`, `onClick`

### `<StatsBar />`
Accepts `stats[]` — renders a 4-column icon + number + label grid.

---

## Pages

| Page | Route | Key Features |
|------|-------|-------------|
| Home | `/` | Hero with search bar, stats, destinations strip, featured packages, testimonials, CTA banner |
| Destinations | `/destinations` | Sticky filter bar, 3-col responsive grid, CTA section |
| Packages | `/packages` | Filter chips, 2-col horizontal cards, newsletter section |
| About | `/about` | Full-page hero, story, mission/vision, pillars, stats band, team grid |
| Contact | `/contact` | Overlay hero, form with send simulation, info card, map placeholder |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# 1. Navigate into the project
cd tour-travel-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output goes to `dist/`. Preview it locally:

```bash
npm run preview
```

---

## Design System

All design tokens live in `src/styles/global.css` as CSS custom properties:

| Token | Value |
|-------|-------|
| `--color-primary` | `#002045` (deep navy) |
| `--color-secondary` | `#13696a` (teal) |
| `--font-display` | Montserrat |
| `--font-body` | Inter |
| `--container-max` | 1280px |
| `--space-section-gap` | 120px |


