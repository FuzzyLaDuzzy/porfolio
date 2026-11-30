# Flávio Silva · Portfolio

My personal portfolio: who I am, what I've built and how to reach me. In English and Portuguese.

**Live site → [fuzzyladuzzy.github.io/porfolio](https://fuzzyladuzzy.github.io/porfolio/)**

[![Portfolio preview](public/og.png)](https://fuzzyladuzzy.github.io/porfolio/)

I'm a Master's student in Informatics Engineering at the University of Minho (Braga, Portugal), open to junior roles and professional internships.

## Featured projects

| Project | What it is | Stack |
| --- | --- | --- |
| [**JobRadar**](https://github.com/FuzzyLaDuzzy/jobradar) | Open-source job finder for Portugal: searches 30+ job sites at once, scores each job against your profile, with an optional AI assistant. Runs on Windows, macOS, Linux and Android. [Try it live](https://fuzzyladuzzy.github.io/porfolio/jobradar-demo/index.html) in the browser. | Python, FastAPI, Vue 3, SQLite, GitHub Actions |
| [**dqvouch**](https://github.com/FuzzyLaDuzzy/dqvouch) | My MSc thesis tool: an LLM proposes data quality tests, deterministic validators and a person check them, then they run on PostgreSQL or ClickHouse. | Python, FastAPI, Vue 3, LLMs |

## How this site is built

- **Next.js 15** (App Router) as a static export, **React 19** and **TypeScript**
- **Tailwind CSS 4** for styling, **Framer Motion** for animations
- Deployed to **GitHub Pages** by GitHub Actions on every push to `main` ([workflow](.github/workflows/nextjs.yml))
- All text and project data live in [`src/app/content.ts`](src/app/content.ts), so adding a project or a skill never touches the layout code
- Link previews (Open Graph), structured data for search engines, and content that shows without JavaScript

## Run it locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Contact

- LinkedIn: [Flávio Silva](https://www.linkedin.com/in/flávio-alex-silva/)
- GitHub: [@FuzzyLaDuzzy](https://github.com/FuzzyLaDuzzy)
- CV: [cv.pdf](public/cv.pdf)
