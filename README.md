# Rock Paper Science

Angular single-page application for [Rock Paper Science](https://huginnmuninnresearch.com) — a blog of environmentalism, scientific curiosities, programming and data science.

## Tech stack

- **Angular 22** (standalone components, lazy-loaded routes, signals, zoneless-friendly change detection)
- **Bootstrap 5** (styling and collapsible navbar via `Collapse`)
- **TypeScript 6**, **RxJS 7**, **ESLint 10** + `@angular-eslint` (flat config), **Prettier 3**
- **Karma/Jasmine** unit tests, **Playwright** end-to-end tests
- **GitHub Pages** static hosting (GitHub Actions build → Pages deploy)

## Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0` (Node 24 recommended) and npm
- Google Chrome (for running Karma and Playwright locally; Playwright uses `channel: 'chrome'`)

## Local development

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. In development, the API base URL defaults to the same-origin `/api` and an in-memory mock interceptor serves the essays from `posts/` (regenerated on `npm start` via `npm run content:generate`), so no backend is needed. To use a real backend in development, serve a `/config.json` with `{"apiUrl":"https://your-api.example.com/api"}`.

### Scripts

| Script                                    | Description                                                           |
| ----------------------------------------- | --------------------------------------------------------------------- |
| `npm start`                               | Regenerate sample content from `posts/` and start dev server on 4200  |
| `npm run content:generate`                | Regenerate `src/app/_data/sample-blogs.ts` from `posts/*.md`          |
| `npm run build` / `npm run build:prod`    | Development / production build into `dist/RockPaperScienceUi/`        |
| `npm run lint`                            | Lint TypeScript and templates with ESLint                             |
| `npm run format` / `npm run format:check` | Format / verify formatting with Prettier                              |
| `npm test` / `npm run test:ci`            | Interactive / single headless Karma run                               |
| `npm run e2e`                             | Run Playwright end-to-end tests (starts the dev server automatically) |

## API configuration

All published articles are served as a **static JSON file** (`src/assets/blogs.json`), generated from `posts/*.md` by `npm run content:generate` (automatically run before `npm start` and `npm run build`). `BlogReadService` fetches `/assets/blogs.json`, so the public site requires **no backend API and no CORS configuration**. The create/update/delete services target `environment.apiUrl` for a future authenticated authoring interface.

## API contract & authoring posts

All API responses use `ApiResponse<T>`:

```json
{ "success": true, "message": "ok", "content": {}, "exceptions": [] }
```

The public site reads static `/assets/blogs.json` instead of these endpoints. Endpoints (prefixed with `environment.apiUrl`) for future authoring tooling:

| Method   | Endpoint                   | Purpose                                      |
| -------- | -------------------------- | -------------------------------------------- |
| `GET`    | `/readBlog`                | Returns `Blog[]`                             |
| `POST`   | `/createBlog`              | Creates a `Blog`                             |
| `PATCH`  | `/updateBlog?blog_id=<id>` | Patches fields of a `Blog` (`Partial<Blog>`) |
| `DELETE` | `/deleteBlog?blog_id=<id>` | Deletes a `Blog`                             |

A `Blog` has `title`, `author`, `theme`, `sub_theme`, `blog_parts[]` (each with `text`, `blob_url`, `image_caption`), `tags[]`, `references[]`, `blob_url`, and `id`. There is no authoring UI yet — posts are authored against the backend API; `BlogCreateService`, `BlogUpdateService`, and `BlogDeleteService` wrap those endpoints for a future admin interface. The `/meta` page lists and filters fetched posts, and `/blog/:id` renders an individual article.

## Project structure

```text
src/app/
  _interceptors/      HTTP error interceptor (feeds AlertService)
  _models/            Blog, Alert, ApiResponse, AppConfig interfaces
  _services/          API blog services, AppConfigService, AlertService
  alert/              Dismissible alert display
  blog-detail/        Article view (/blog/:id)
  category/           Shared placeholder category page
  home/  meta/  climate/  computing-code/  poetry-prose/  no-page/
  navbar/             Bootstrap navbar
  app.component.*     Root layout, skip link, <main>, footer
  app.routes.ts       Lazy-loaded route table
playwright.config.ts  Playwright configuration
e2e/                  Playwright specs
posts/                Markdown articles + images (source of truth)
src/assets/blogs.json Generated static article catalogue
```

## CI/CD and deployment

The site is a **static single-page application** deployed to **GitHub Pages** — no containers, registry, or Kubernetes cluster required.

- **CI** (`.github/workflows/ci.yaml`): on pull requests and non-main pushes — `npm ci`, lint, unit tests, production build, e2e tests, and blocking `npm audit --omit=dev`.
- **Deploy** (`.github/workflows/deploy.yaml`): on pushes to `main` (or manual dispatch) — runs the same checks, builds the production bundle, and uploads `dist/RockPaperScienceUi/` to GitHub Pages. Each push replaces the previously published static files.

**One-time setup:** in repository **Settings → Pages → Build and deployment**, set **Source: GitHub Actions** and save. No secrets or tokens are needed thereafter — every push to `main` deploys automatically. To serve a custom domain, configure it in Pages settings (and add a `CNAME` file at the site root if needed).

## Accessibility

Includes a skip-to-content link, `<main>` landmark with focus management on navigation, `aria-current="page"` on active navigation links, semantic headings, `aria-live` alerts, and alt text on images.
