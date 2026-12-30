# John Oluwaseyi: Engineering Portfolio

Source for my portfolio, which presents production work as engineering case studies with architecture diagrams. Built with React and TypeScript.

**Live site:** https://johnseyi.github.io

![Portfolio home page](docs/home-page.png)

## Overview

The site is written for recruiters and engineering teams. It opens with who I am, where I am and what I'm available for, then shows four projects. Each has a short summary and a case study that opens in place: the problem, the constraints, my responsibility, the decision, its trade-offs and the evidence.

## Main features

- **Four case studies:** Okelcor GmbH, Okelcor Partner, a cinema platform in development and WellaPath
- **Experience, skills and education**, grouped by type of work
- **Architecture diagrams** drawn as inline SVG, with a separate layout for small screens
- **Light and dark themes**, with the choice remembered in the browser
- **Keyboard and reduced-motion support**, including the mobile menu
- **Readable without JavaScript**, because the page is rendered to HTML when it is built

## Technology stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- GitHub Actions and GitHub Pages

## Engineering decisions

- **Content lives in typed modules.** Text, links and project details are in [`src/data/`](src/data), so most copy changes do not touch a component.
- **The page is rendered at build time.** [`scripts/prerender.mjs`](scripts/prerender.mjs) writes the finished HTML into `dist/index.html`. Visitors and search engines see the content before any JavaScript runs.
- **Diagrams are code.** They stay sharp at any size and use the same colour variables as the rest of the page.
- **Nothing loads from another site.** Fonts and images are served from this repository, with no trackers.

## Getting started

```bash
git clone https://github.com/johnseyi/johnseyi.github.io.git
cd johnseyi.github.io
npm ci
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Check types without building |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |

## Updating the content

| To change | Edit |
|---|---|
| Name, availability, links, education | `src/data/profile.ts` |
| Case studies, mobile apps, other projects | `src/data/projects.ts` |
| Work history | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Engineering decisions | `src/data/engineering.ts` |
| CV | Replace `public/John-Oluwaseyi-CV.pdf` and keep the filename |

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages after a push to `main`.

## Project structure

```
src/components/   Page sections, diagrams and shared elements
src/data/         Typed portfolio content
src/hooks/        Active navigation section
scripts/          Build-time rendering
public/           CV, images, fonts and search files
```

The Geist fonts are licensed under the [SIL Open Font License](public/fonts/OFL.txt).

## Author

John Oluwaseyi · [Portfolio](https://johnseyi.github.io/) · [LinkedIn](https://www.linkedin.com/in/johnoluwaseyi/) · [Email](mailto:leojohnseyi@gmail.com)
