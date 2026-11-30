# Lamiae El Jabri — Portfolio

Personal portfolio of Lamiae El Jabri, Software Engineering student at EMSI Rabat (DDSI, class of 2027), focused on AI-integrated, full-stack products.

**Live site:** https://lamiae-eljabri.vercel.app

## What's inside

The site is a single scrolling page plus one case-study page per project.

| Section | Content |
| --- | --- |
| Hero, Story, Timeline | Who I am, how I got here, internships and freelance work |
| Approach, How I Think, Design Process | How I work across schema, API, model and interface |
| Projects | Selected work with links to code and detailed case studies (`/work/[slug]`) |
| Labs | Short technical write-ups: what each project taught me |
| Open Source | Public repositories and the daily-updated contribution grid |
| Achievements, Tech Stack, AI, Certifications | Results, tools and current focus |
| Contact | Email, LinkedIn, GitHub, downloadable resume (`public/resume.pdf`) |

## Stack

- **Next.js 16** (App Router) and **React 19**
- **TypeScript** and **Tailwind CSS**
- **Framer Motion** and **GSAP** for motion, **Three.js** for the hero and AI scenes
- Light and dark themes, reduced-motion support
- SEO: metadata, Open Graph image, `sitemap.xml` and `robots.txt` generated from `src/data/site.ts`

## Project structure

```
src/
├── app/                  # App Router: layout, home page, /work/[slug], sitemap, robots
├── components/
│   ├── sections/         # One component per home-page section
│   ├── work/             # Case-study page components
│   └── ui/               # Shared UI pieces (text effects, buttons)
├── data/
│   ├── site.ts           # Name, links, canonical URL, SEO settings
│   └── projects.ts       # Projects and case-study content
└── lib/                  # Motion presets and helpers
```

Most content changes only touch `src/data/site.ts` and `src/data/projects.ts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Deployment

Deployed on **Vercel**. Every push to `main` triggers a new production deployment.

The contribution grid in the Open Source section is generated every day by a GitHub Action in [lamii21/lamii21](https://github.com/lamii21/lamii21).

## Contact

- Email: lamiaeeljabri00@gmail.com
- LinkedIn: https://www.linkedin.com/in/lamiae-eljabri
- GitHub: https://github.com/lamii21
