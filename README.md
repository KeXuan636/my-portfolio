# Portfolio Template

A single-page developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP, and Lenis smooth scroll. Editorial dark hero, scroll-triggered reveals, and a project grid — fork it, drop in your own content, and ship.

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS v4
- [GSAP](https://gsap.com) + ScrollTrigger for animation
- [Lenis](https://lenis.darkroom.engineering) for smooth scroll
- `react-icons`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Making it yours

This repo ships with placeholder copy and generic solid-color images so it runs out of the box — nothing to configure before `npm run dev` works. Replace the placeholders in this order:

### 1. Site config — `src/app/data/aboutMe.tsx`

This is the one file you need to edit. It holds your name, role, contact links, hero copy, about-section bio, stats, and footer tagline. Every field has a comment explaining what it controls.

### 2. Projects — `src/app/data/myProjects.tsx`

Replace the five placeholder entries with your own projects (name, description, tech stack, key features, links, and an image).

### 3. Images — `public/assets/`

Swap these files for your own, keeping the same filenames (or update the imports in `myProjects.tsx` / `Main.tsx` if you rename them):

| File | Used for |
|---|---|
| `hero-photo-placeholder.png` | Desktop hero photo |
| `hero-photo-placeholder-mobile.png` | Mobile hero photo |
| `project-placeholder-1.png` … `5.png` | Project card images |

### 4. Resume

Drop your resume at `public/resume.pdf` — the hero section's "Download Resume" button links there already.

### 5. Icons & social preview

`src/app/icon.png`, `src/app/favicon.ico`, and `src/app/opengraph-image.png` are currently plain placeholders — replace them with your own favicon and Open Graph image (1200×630 recommended for the OG image).

### 6. Page metadata

`src/app/layout.tsx` builds the `<title>` and meta description from `aboutMe.tsx`, so step 1 handles most of it. Adjust further there if you want custom SEO copy.

## Project structure

```
src/app/
├── components/       # UI sections (Main/hero, About, Projects, Contacts, Footer, Navbar)
├── data/
│   ├── aboutMe.tsx    # ← your site config (identity, copy, links)
│   └── myProjects.tsx # ← your project list
├── (pages)/           # standalone routes, e.g. /all-projects
├── layout.tsx
└── page.tsx
```

## Deploying

Deploys cleanly to [Vercel](https://vercel.com/new) — connect the repo and it'll auto-detect the Next.js build.

## License

MIT — see [LICENSE](./LICENSE). Use it, fork it, ship it. Attribution appreciated but not required.
