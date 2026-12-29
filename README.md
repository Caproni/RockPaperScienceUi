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

`AppConfigService` loads `/config.json` before bootstrap via `provideAppInitializer` and falls back to the build-time `environment.apiUrl`. The deploy workflow copies `src/config.json` (the production API base URL) into the published site; edit that file to target a different backend. Local `ng serve` deliberately does not serve `/config.json`, so the dev mock API remains active. Ensure the API's CORS policy permits requests from your deployed origin.

## API contract & authoring posts

All API responses use `ApiResponse<T>`:

```json
{ "success": true, "message": "ok", "content": {}, "exceptions": [] }
```

Endpoints (prefixed with `API_URL`):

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
src/config.json       Production API URL served as a static file
```

## CI/CD and deployment

The site is a **static single-page application** deployed to **GitHub Pages** — no containers, registry, or Kubernetes cluster required.

- **CI** (`.github/workflows/ci.yaml`): on pull requests and non-main pushes — `npm ci`, lint, unit tests, production build, e2e tests, and blocking `npm audit --omit=dev`.
- **Deploy** (`.github/workflows/deploy.yaml`): on pushes to `main` (or manual dispatch) — runs the same checks, builds the production bundle, and uploads `dist/RockPaperScienceUi/` to GitHub Pages. Each push replaces the previously published static files.

**Setup:** no secrets, tokens, or manual Pages configuration are needed for a public repository — `actions/configure-pages@v5` uses `enablement: true` to enable Pages with the GitHub Actions build source on the first run. To serve a custom domain or a different API, configure the custom domain in Pages settings and edit `src/config.json`.

## Accessibility

Includes a skip-to-content link, `<main>` landmark with focus management on navigation, `aria-current="page"` on active navigation links, semantic headings, `aria-live` alerts, and alt text on images.
