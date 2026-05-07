# Adheena Abdul Kader — Portfolio

A dark, architectural portfolio built with React + Vite, Tailwind CSS, and Framer Motion.

## Aesthetic direction

- **Dark / technical / architectural**: near-black canvas with a fine dot-grid background, electric-lime accent (`#C8FF3D`) used sparingly
- **Typography**: Bricolage Grotesque (variable, with `opsz` axis driving headline character) + JetBrains Mono for technical labels
- **Layout language**: tight 12-column grid, dimension-line dividers, corner crosshair markers, "spec sheet" tables, live IST clock — leans into a designer's *operating-system / spec-document* feel
- **Motion**: precise, mechanical fades and slides

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build for production

```bash
npm run build
npm run preview
```

Static output lands in `/dist` — drop on Vercel, Netlify, GitHub Pages, or any static host.

## Customizing

All content lives in **constants at the top of `src/App.jsx`**:

- `PROJECTS` — flagship case studies. Each can have an `image` URL or `confidential: true` (renders the animated SVG flow placeholder).
- `LAB_WORK` — Behance freelance grid
- `EXPERIENCE` — work history
- `CAPABILITIES` — 4×4 matrix in About
- `TOOLS` — software list
- `NAV_LINKS` — top navigation

### Portrait

Replace `public/portrait.jpg` with any new image at the same path.

### Theme colors

Edit the variables at the top of `src/index.css`:

```css
:root {
  --bg: #0B0B0C;       /* near-black canvas */
  --text: #F4F4F5;     /* primary text */
  --accent: #C8FF3D;   /* electric lime — used sparingly */
}
```

Tailwind reads matching values from `tailwind.config.js`.

### Behance images

Lab section images currently hot-link to Behance's CDN. If hot-linking ever breaks, download each image, drop into `public/work/`, and replace the `image` URL in `LAB_WORK` with `/work/filename.png`.

## Deployment

```bash
npm i -g vercel && vercel
```

Or drag `dist/` to netlify.com/drop.
"# adheena-portfolio" 
