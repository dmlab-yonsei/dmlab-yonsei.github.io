# Form Follows Motion

Research project website, built with [Astro](https://astro.build) as a static site for GitHub Pages.

## Run it on your computer

Requires Node.js 18.20 or newer (22 recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs the finished site to dist/
```

## Where to edit

Content is edited in **Pages CMS** (https://app.pagescms.org): sign in, open this repository, and use the forms.
Every save is a commit to `main`, and the site rebuilds in about 1–2 minutes. The form setup lives in `.pages.yml`.

| What | File (Pages CMS menu) |
|---|---|
| Project History entries | `src/content/history/*.md` (Project History 항목) |
| ES run log | `src/content/runs.json` (실험 Run 기록) |
| Home page text and videos | `src/content/home.json` (Home 페이지) |
| People | `src/content/people.json` (팀원) |
| Publications | `src/content/publications.json` (논문 (Publications)) |
| Research page cards | `src/content/research.json` (Research 페이지) |
| Project Overview panels | `src/content/overview.json` (Project Overview 페이지) |
| History tables and intro | `src/content/history-page.json` (Project History 표·소개) |
| Lab name, address, email | `src/content/site.json` (연구실 정보) |
| Menu | `src/data/site.ts` |
| Layout, colours, fonts, animations | `src/pages/*.astro`, `src/components/`, `src/styles/global.css` |

Uploaded images and videos go to `public/media/`. A video `name.mp4` uses `name.jpg` as its poster if that file exists.

Text fields accept `**bold**`, `[[orange]]`, `((green))` and `[link](https://...)`.
Text marked "임시 문구" (placeholder) is shown grey; untick it once the real copy is in.

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

The address will be `https://<username>.github.io/<repository>/`.
A repository named `<username>.github.io` is published at `https://<username>.github.io/` instead; the workflow handles both.
