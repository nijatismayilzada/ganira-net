# ganira.net

Personal multilingual (`en` / `az`) lifestyle blog built with Next.js 16 (Pages Router), React 19, Bulma/Sass, and Markdown articles.

## Running with Node.js / npm

Requires Node.js 20+ (22 LTS recommended) and npm:

```bash
npm install
npm run dev
```

The blog will be available at [http://localhost:3001](http://localhost:3001).

### Available scripts

```bash
npm run dev     # Start development server on port 3001
npm run lint    # Run ESLint (flat config)
npm run build   # Production build (compresses images & generates RSS/sitemap)
npm run start   # Serve the production build on port 3001
npm audit       # Check dependency vulnerabilities
```

## Running with Docker (no local npm required)

You can install dependencies, lint, build, and run the site using `node:22-slim` (Debian glibc, matching Vercel and standard Linux hosts) without installing `npm` on the host. Passing `-u "$(id -u):$(id -g)"` keeps generated files owned by your user.

### Install dependencies

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp \
  -v "$PWD:/app" -w /app \
  node:22-slim npm install
```

### Development server

```bash
docker run --rm -it -u "$(id -u):$(id -g)" -e HOME=/tmp \
  -p 127.0.0.1:3001:3001 \
  -v "$PWD:/app" -w /app \
  node:22-slim npm run dev
```

*(Runs on [http://localhost:3001](http://localhost:3001) by default.)*

### Lint, build, and security audit

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp \
  -v "$PWD:/app" -w /app \
  node:22-slim sh -c "npm run lint && npm run build && npm audit"
```

### Preview the production build

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp \
  -p 127.0.0.1:3001:3001 \
  -v "$PWD:/app" -w /app \
  node:22-slim npm run start
```

> **Note:** Always use a glibc-based image like `node:22-slim` (not `alpine`/musl) when updating `package-lock.json`, so native optional dependencies such as `@next/swc-linux-x64-gnu` and `sharp` stay in sync with Vercel and standard Linux builds.

## Writing a new article

Create a folder under `_articles/<slug>/` containing `article.md` and an `article/` subfolder for images:

```markdown
---
title: 'Article title'
description: 'Short description shown on cards and in RSS/SEO metadata.'
category: 'Travel'
locale: 'en'
image: 'article/cover.jpg'
date: '2026-12-24'
---

Article content in Markdown...
```

Running `npm run build` automatically:
- Compresses article images into `public/article/` using `sharp`
- Generates locale RSS feeds (`public/feed/rss-en.xml`, `public/feed/rss-az.xml`)
- Generates `public/sitemap.xml` (referenced by `public/robots.txt`)
