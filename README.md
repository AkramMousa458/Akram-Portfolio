# Akram Mousa — Portfolio

Premium personal portfolio for **Akram Mousa**, Flutter Developer.

Built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — run ESLint

## Content editing

All site content lives in centralized TypeScript data files:

- `src/data/profile.ts` — name, bio, nav, socials, highlights, SEO
- `src/data/projects.ts` — project case studies and image paths
- `src/data/experience.ts` — work experience
- `src/data/skills.ts` — tech stack categories
- `src/data/education.ts` — education and courses

## Replacing project screenshots

1. Drop real screenshots into:

```
public/images/projects/
  home-healers/
  moqata3a/
  contech/
  shafie/
  pharmygo/
  seizure-prediction/
```

2. Or update `images` paths in `src/data/projects.ts`.

Temporary mockups are clearly labeled as placeholders.

## Resume

Add your PDF to:

```
public/resume/Akram-Mousa-CV.pdf
```

## Project routes

- `/`
- `/projects/home-healers`
- `/projects/moqata3a`
- `/projects/contech`
- `/projects/shafie`
- `/projects/pharmygo`
- `/projects/seizure-prediction`
