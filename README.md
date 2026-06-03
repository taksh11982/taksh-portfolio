# Taksh Lade — Portfolio

A clean, minimalist developer portfolio built with Astro and Tailwind CSS. This repository contains my personal portfolio site showcasing projects, skills, education, and contact links.

**Who I am**

- **Name:** Taksh Lade
- **Title:** 4th Year IT Student at DDU, Nadiad
- **About:** I build web apps and backend services, practice competitive programming, and contribute to open-source projects. I’ve solved many problems on LeetCode and participate in contests on multiple judge platforms.

## Tech Stack

- Astro (Static site)
- Tailwind CSS v4
- TypeScript

## What’s in this repo

- `src/config.ts` — Single source of truth for all content (name, bio, social links, projects, skills, etc.).
- `src/components/` — Reusable Astro components (Hero, About, Projects, Footer, etc.).
- `public/` — Static assets (images, resume PDF, favicon).
- `package.json` — Project scripts and dependencies.

## Quick start (local development)

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 (Astro will show the correct port in the terminal).

Build for production:

```bash
npm run build
npm run preview
```

## Customize your site

All site content is configured in `src/config.ts`. Common edits:

- Update your name, title, and about text.
- Set `accentColor` to change the theme color.
- Add or remove social links under `social` (email, linkedin, github, twitter/x, leetcode, codechef, codeforces, phone).
- Add projects to the `projects` array (each project supports `name`, `description`, `github`, `demo`, `skills`).

After editing `src/config.ts`, the site updates automatically in dev mode.

## Social links & visibility

I updated the site to display visible labeled social chips (e.g., GitHub, LeetCode, CodeChef) in both the hero and footer so visitors can immediately see where to find my profiles.

## Deployment

You can deploy this site to any static hosting provider. Recommended options:

- Vercel — quick Astro integration
- Netlify — good for static sites
- GitHub Pages — simple for personal sites

See Astro docs for provider-specific steps: https://docs.astro.build/en/guides/deploy/

## Commit & next steps

I recommend committing the README change and the UI updates you just made. Example git commands:

```bash
git add .
git commit -m "Personalize README and show labeled social links"
git push
```

If you want, I can create a small `README` badge, add a live demo link, or prepare a short deploy workflow (GitHub Actions) — tell me which next.

## License

This repository follows the terms of the existing LICENSE.md (MIT).
