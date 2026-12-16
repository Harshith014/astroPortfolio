# astroPortfolio

Personal engineering portfolio for **Sai Harshith M** — Senior Full-Stack & AI Systems Engineer.

Rebuilt with **Astro 5**, **TypeScript**, and **Tailwind CSS v4**, compiling to a 100% static site deployed to **GitHub Pages** via GitHub Actions.

## Live Site

[https://harshith014.github.io/astroPortfolio/](https://harshith014.github.io/astroPortfolio/)

## Architecture & Features

- **Static Astro 5 + TypeScript:** Component-driven layout with typed data modules (`src/data/profile.ts`, `src/data/experience.ts`, `src/data/projects.ts`, `src/data/skills.ts`).
- **Editorial Dark / Light Theme:** CSS design tokens with persisted theme toggle and `prefers-reduced-motion` support.
- **Interactive Experience & Project Filtering:** Filter engineering highlights by specialization (`Full-Stack & MERN`, `Python & APIs`, `AI / ML & GenAI`) and inspect confidential enterprise flagship systems (`Nexus Core`, `CortexAI`, `VisionGuard`, `NeuraFlow`, `AgentSphere`, `VisionGuide`, `Chatmos`) alongside public open-source builds (`Affame`, `Chat Website`, `MCQ Assessment Portal`, `Quizz`).
- **Async Contact & Accessibility:** Formspree `fetch()` submission with inline validation and status feedback, one-click email/phone copy buttons, semantic HTML5 landmarks, and JSON-LD `Person` metadata.

## Local Development

```bash
npm install
npm run dev
```

To run type checks and generate the static production bundle in `dist/`:

```bash
npm run check
npm run build
```

## GitHub Pages Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml`, which builds the static Astro site (`withastro/action@v6`) and deploys `dist/` using `actions/deploy-pages@v4`.

In your GitHub repository settings, ensure **Settings -> Pages -> Build and deployment -> Source** is set to **GitHub Actions**.
