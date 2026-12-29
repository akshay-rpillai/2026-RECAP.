# 2026-RECAP

## MY 2026 — A YEAR IN REVIEW

An interactive, documentary-style single-page digital yearbook built with **React**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```powershell
npm.cmd install
npm.cmd run dev
```

Build for production:

```powershell
npm.cmd run build
```

## Preview with VS Code Live Server

Live Server is configured to serve the built app from `dist` rather than the React source files. Run `npm.cmd run build` before clicking **Go Live**, and rebuild after changing the app.

## Editing Content & Photos (Owner Only)

Public visitors see a **read-only** experience (`ALLOW_CUSTOMIZE = false` in [`src/data/yearbookData.js`](src/data/yearbookData.js)).

To permanently update photos or text before deploying:
1. Place images inside `public/images/`.
2. Reference them in `DEFAULT_IMAGES` inside [`src/data/yearbookData.js`](src/data/yearbookData.js) using `` `${import.meta.env.BASE_URL}images/your-file.jpg` ``.
3. Update copy, profile details, or stats in [`src/data/yearbookData.js`](src/data/yearbookData.js) and rebuild (`npm.cmd run build`).

## Deploying to GitHub Pages

This project includes `base: './'` in [`vite.config.js`](vite.config.js) and an automatic workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. Create a new repository on GitHub (for example `my-2026-year-in-review`).
2. Push this project folder to the `main` branch (or upload the files via GitHub web UI / GitHub Desktop).
3. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. GitHub Actions will build and publish your site to `https://<your-username>.github.io/<repo-name>/`.
