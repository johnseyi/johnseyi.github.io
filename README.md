# John Oluwaseyi: Engineering Portfolio

Source for my portfolio, which presents production work as engineering case studies with architecture diagrams. Built with React and TypeScript.

**Live site:** https://johnseyi.github.io

![Portfolio home page](docs/home-page.png)

## Overview

Each case study covers the constraint, what I built and one engineering decision behind it. The work includes offline sales sync, a multi-tenant cinema platform and an on-device clinical decision-support app.

## Main features

- **Four case studies:** Okelcor GmbH, Okelcor Partner, Century Cinemax and WellaPath
- **Architecture diagrams** drawn as inline SVG that adapt to the theme and screen width
- **Light and dark themes**, with the choice remembered in the browser
- **Reduced-motion support** for visitors who turn animations off
- **Search and sharing metadata** with JSON-LD and Open Graph tags

## Technology stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- GitHub Actions and GitHub Pages

## Engineering decisions

- **Content lives in one typed module.** Case studies and project details are in [`src/data/work.ts`](src/data/work.ts), so most copy changes do not touch a component.
- **Diagrams are code.** Inline SVG stays sharp at any size and uses the same colour variables as the rest of the page.
- **The theme loads before first paint.** Visitors who choose dark mode do not see a flash of the light theme.

## Getting started

```bash
git clone https://github.com/johnseyi/johnseyi.github.io.git
cd johnseyi.github.io
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages after a push to `main`.

## Project structure

```
src/components/   Page sections, case studies and diagrams
src/data/         Typed portfolio content
src/hooks/        Theme handling
public/           CV and project images
```

## Author

John Oluwaseyi · [Portfolio](https://johnseyi.github.io/) · [LinkedIn](https://www.linkedin.com/in/johnoluwaseyi/) · [Email](mailto:leojohnseyi@gmail.com)
