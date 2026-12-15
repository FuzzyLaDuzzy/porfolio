# Portfolio

My personal site: **[porfolio-ace1.vercel.app](https://porfolio-ace1.vercel.app/)**, in English and Portuguese, with my projects, skills and CV, and live demos of [JobRadar](https://github.com/FuzzyLaDuzzy/jobradar) and [dqvouch](https://github.com/FuzzyLaDuzzy/dqvouch) that run in the browser. It opens in the browser's language; `?lang=pt` or `?lang=en` in the link picks one.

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

Every push to `main` publishes the site on Vercel, its main address (`site` in `src/app/layout.tsx`), and on [GitHub Pages](https://fuzzyladuzzy.github.io/porfolio/) (`.github/workflows/nextjs.yml`). On GitHub Pages it lives under `/porfolio`, which `next.config.ts` adds to every path.
