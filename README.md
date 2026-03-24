# Vue 3 Notes + Projects Starter

A hybrid personal site starter built with Vue 3 and Vite.

## What this version includes

- Home page with latest notes, featured projects, and category links
- Notes library with category filtering
- Projects page for portfolio-style case studies
- Categories page that groups notes by topic
- Table of contents blocks on note and project detail pages
- GitHub Pages deployment workflow

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Edit your content

Open:

```bash
src/data/content.js
```

That file contains both notes and projects.

## Deploy to GitHub Pages

1. Create a public GitHub repository.
2. Push this project to the `main` branch.
3. In the repository, open `Settings > Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Every push to `main` will then deploy the site automatically.
