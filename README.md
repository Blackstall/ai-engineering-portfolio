# AI Engineering Portfolio

Personal portfolio of AI engineering projects for banking and financial services.
Built with Next.js 14 (App Router, static export), TypeScript and Tailwind CSS.

| Route | Content |
|---|---|
| `/` | Introduction, project cards, competencies, background |
| `/projects/bankassist-ai` | Full case study (completed) |
| `/projects/fraudsense-ai` | Full case study (completed) |
| `/projects/agentbank-ai` | Full case study (completed) |
| `/projects/bankdoc-ai` | Full case study (completed) |
| `/projects/bankquery-ai` | Full case study (completed) |

## Run locally

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Before deploying

Edit `content/site.ts`: set `githubUser`, and set `demoUrl` for each project once it is live.

## Deploy

* **Vercel:** import the repository; framework preset Next.js; no environment variables needed.
* **GitHub Pages:** `npm run build` and publish the `out/` folder.

Disclaimer: the projects are independent proofs of concept using synthetic data and are not
affiliated with or endorsed by any financial institution.
