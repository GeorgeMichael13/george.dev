# George Michael Victor — Portfolio

A single-page portfolio site built with React, TypeScript, Vite, Tailwind
CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  assets/         Profile photo
  components/     Navbar, Hero, About, Services, Portfolio, Contact, Footer
  data/           Content: services, experience/skills, projects
```

Editing content (job history, skills, project descriptions) only requires
touching the files in `src/data/` — the components read from there.

## Project preview images

The portfolio cards show real screenshots, loaded from `public/`:

| Project           | Expected file          |
|--------------------|------------------------|
| PurpleChat-Neural   | `public/purplechat.png` |
| VeloCall            | `public/velocall.png`   |
| GV Movies           | `public/lensqr.png`     |
| Manifest            | `public/manifest.png`   |
| Opay Redesign       | `public/opay.png`       |

To change or update an image, drop a new file into `public/` with a matching
name, or update the `image` path for that project in `src/data/projects.ts`.
For best results, use a roughly 400:220 (≈16:9) crop of the top of the page.

## Deploying

This is a static Vite build — drag the `dist/` folder (after `npm run
build`) onto Netlify Drop, or connect the repo to Netlify/Vercel for
automatic deploys.
