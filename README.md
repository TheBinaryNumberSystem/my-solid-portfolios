# Abhishek Goswami — Personal Solid Portfolio

A responsive personal portfolio built with **SolidJS**, **TypeScript**, **Vite**, and **Bootstrap 5**.

## Features

- **Multi-Page SPA Routing** (`@solidjs/router`) with lazy-loaded routes and animated page transitions (`/` Home, `/about` About, `/projects` Projects, `/blogs` Blogs).
- **Light & Dark Theme Toggle** persisted in `localStorage` (`src/themeState.ts`).
- **Page & Image Loading Skeletons** via `Suspense` fallbacks and `usePageSkeleton` (supports `?skeleton=1` query parameter for previewing loading states).
- **Interactive UI Components**:
  - **About Page**: Flip-card profile avatar (`ProfileFlip`), achievements stats, animated experience and education timelines, core skills canvas, and operational skills grid.
  - **Projects Page**: Featured project showcase (`FeaturedProjects`) and lazy-revealed project card grid (`ProjectCards`).
  - **Blogs Page**: Featured blog cards (`FeaturedBlogs`) and article list with hover image previews (`AllArticles`).
  - **Global Navigation & Actions**: Responsive navbar with social links, rotating circular `Hire Me` button, and footer contact link.

## Tech Stack

- **Framework**: [SolidJS](https://www.solidjs.com/) (`solid-js`, `@solidjs/router`)
- **Language**: TypeScript
- **Build Tool**: Vite (`vite`, `vite-plugin-solid`)
- **Styling & Icons**: Bootstrap 5, Bootstrap Icons, `solid-icons`, custom CSS
- **Animations**: `motion`, `solid-motionone`, `@motionone/solid`, `solid-transition-group`

## Project Structure

```text
src/
├── assets/                 # Profile, project, and blog images
├── components/
│   ├── Achievements/       # Achievement counters on About page
│   ├── Articles/           # Article list with hover image previews
│   ├── BlogsSkeleton/      # Skeleton loader for Blogs page
│   ├── Education/          # Scroll-linked education timeline
│   ├── Experience/         # Scroll-linked experience timeline
│   ├── Featured Blogs/     # Featured blog cards
│   ├── Featured Project/   # Featured project showcase card
│   ├── Footer/             # Site footer
│   ├── Hire Me/            # Rotating Hire Me badge
│   ├── Icons/              # Custom SVG icons
│   ├── Logo/               # Navbar AG logo
│   ├── Navbar/             # Navigation bar, mobile drawer, theme toggle
│   ├── OperationalSkills/  # Operational skills section
│   ├── ProfileFlip/        # Interactive 3D flip profile image
│   ├── Projects Cards/     # Project grid cards
│   ├── Skeleton/           # Shared skeleton styles, page skeletons, SkeletonImage
│   ├── Skills/             # Interactive skills canvas
│   └── Transition/         # Route transition overlay
├── hooks/
│   └── usePageSkeleton.ts  # Image preload + ?skeleton=1 hook
├── pages/                  # Home, About, Projects, Blogs route pages
├── App.tsx                 # Root layout shell
├── index.tsx               # App entry, lazy routes, Suspense fallbacks
├── themeState.ts           # Light/dark theme state
└── transitionState.ts      # Route transition state
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Available Scripts

- **`npm run dev`** — Starts the Vite development server at `http://localhost:5173`.
- **`npm run build`** — Runs TypeScript checks (`tsc -b`) and builds the production bundle into `dist/`.
- **`npm run preview`** — Serves the production `dist/` build locally (default `http://localhost:4173`) to verify bundled assets and CSS.

> **Tip:** Append `?skeleton=1` to any route (e.g. `/about?skeleton=1`) to inspect the loading skeleton UI directly.

## Deployment

Configured for SPA routing on **Vercel** via [`vercel.json`](./vercel.json), which rewrites all routes to `/index.html`.
