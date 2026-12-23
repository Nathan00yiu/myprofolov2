# Nathan Lam — Personal Portfolio

An enterprise-style personal profile and portfolio website for **Nathan Lam** (AI Engineer & Research Assistant, Hong Kong), built from scratch with **React 19**, **TypeScript**, **Vite 6**, and **Tailwind CSS v4**.

https://nathan00yiu.github.io/myprofolov2/

## Features

- **Light & dark themes** with `localStorage` persistence, system color-scheme fallback, and flash-free initialization in `index.html`.
- **Sticky glassmorphic header** with anchor navigation (`Overview`, `Experience`, `Selected Work`, `Capabilities`, `Contact`), theme toggle, primary CTA, and accessible mobile menu.
- **Interactive hero stage** showcasing three core tracks (*Multimodal AI*, *Data intelligence*, *Web & systems*) alongside verified project metrics.
- **Filterable Selected Work** across `AI & Vision`, `Data & Tools`, `Web Apps`, and `Systems & 3D`, powered by bespoke light/dark-adaptive inline SVG architecture diagrams (no external image dependencies).
- **Accessible case study drawer** with Escape-to-close, focus restoration, problem statement, system architecture pipeline, outcomes, specs, and repository/demo links.
- **Experience & printable CV** featuring a clean `@media print` layout triggered by **Print or save CV**.
- **Capabilities bento grid** grouping skills into five domain-focused pillars.
- **Corporate footer & contact** with one-click copy-to-clipboard email, `aria-live` status announcement, direct phone/GitHub links, and availability indicator.

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Build tool:** Vite 6 (`base: './'` for static hosting)
- **Styling:** Tailwind CSS v4 with CSS custom properties for light/dark tokens
- **Icons:** `lucide-react`
- **Typography:** Space Grotesk (display) and Inter (body, with `tabular-nums`)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```text
├── index.html                  # Fonts, metadata, and flash-free theme guard
├── package.json                # Dependencies and scripts
├── tsconfig.json               # Strict TypeScript config
├── vite.config.ts              # Vite + Tailwind v4 plugin config
└── src/
    ├── index.css               # Design tokens, 3-size body scale, print CV styles
    ├── main.tsx                # Application entry point
    ├── App.tsx                 # Theme state, layout orchestration, drawer state
    ├── data/
    │   └── profile.ts          # Single source of truth for all profile & project data
    └── components/
        ├── Header.tsx          # Sticky glassmorphic header and mobile menu
        ├── Hero.tsx            # Hero headline, interactive 3-track stage, metrics
        ├── ProjectVisual.tsx   # Theme-adaptive SVG architectural thumbnails
        ├── SelectedWork.tsx    # Domain filter tabs and 12-column project grid
        ├── CaseStudyDrawer.tsx # Slide-over project detail drawer
        ├── Experience.tsx      # Career timeline, education, languages, print trigger
        ├── Capabilities.tsx    # Asymmetric 12-column skills bento grid
        ├── Footer.tsx          # Copy-email action, links, and availability status
        └── Reveal.tsx          # Scroll-triggered reveal (prefers-reduced-motion aware)
```

## Customizing Content

All personal data, metrics, experience, education, languages, capabilities, and project case studies are centralized in [`src/data/profile.ts`](src/data/profile.ts):

- Update bio, contact details, or availability directly in the exported `profile` object.
- Uncomment/add `linkedinUrl` inside `profile` to automatically display a LinkedIn link in the footer.
- Add, remove, or edit projects in `profile.projects`; set `visual` to any supported variant in `src/components/ProjectVisual.tsx`.
- Adjust light/dark palette tokens or typography scale in [`src/index.css`](src/index.css) under `:root` and `[data-theme="dark"]`.

## Deployment

Running `npm run build` outputs a fully static bundle in `dist/` using relative asset paths (`base: './'`), ready to deploy directly to **GitHub Pages**, **Vercel**, **Netlify**, or any static host.
