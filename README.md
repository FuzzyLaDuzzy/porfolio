# Portfolio

My personal site: **[fuzzyladuzzy.github.io/porfolio](https://fuzzyladuzzy.github.io/porfolio/)**, in English and Portuguese, with my projects, skills and CV, and live demos of [JobRadar](https://github.com/FuzzyLaDuzzy/jobradar) and [dqvouch](https://github.com/FuzzyLaDuzzy/dqvouch) that run in the browser.

- Next.js 15 as a static export, React 19, Tailwind CSS 4 and Framer Motion.
- All the text and project data live in `src/app/content.ts`, so a new project or skill never touches the layout (`src/app/page.tsx`).
- `public/jobradar-demo/` and `public/dqvouch-demo/` are built from each project's own repository (`demo/build.py`).

## Run it

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # the static site, in out/
```

## Deploy

Every push to `main` builds the site and publishes it on GitHub Pages (`.github/workflows/nextjs.yml`). There the site lives under `/porfolio`, which `next.config.ts` adds to every path.
