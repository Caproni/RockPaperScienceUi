# Rock Paper Science

Angular single-page application for [Rock Paper Science](https://huginnmuninnresearch.com) — a blog of environmentalism, scientific curiosities, programming and data science.

## Tech stack

- **Angular 22** (standalone components, lazy-loaded routes, signals, zoneless-friendly change detection)
- **Bootstrap 5** (styling and collapsible navbar via `Collapse`)
- **TypeScript 6**, **RxJS 7**, **ESLint 10** + `@angular-eslint` (flat config), **Prettier 3**
- **Karma/Jasmine** unit tests, **Playwright** end-to-end tests
- **Docker** (`node:24-alpine` builder + `nginxinc/nginx-unprivileged:stable-alpine` runtime), **GHCR**, **Kubernetes/OpenShift**

## Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0` (Node 24 recommended) and npm
- Google Chrome (for running Karma and Playwright locally; Playwright uses `channel: 'chrome'`)

## Local development

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. In development, the API base URL defaults to the same-origin `/api` and an in-memory mock interceptor serves the essays from `posts/` (regenerated on `npm start` via `npm run content:generate`), so no backend is needed. To use a real backend instead, serve a `/config.json` with `{"apiUrl":"https://your-api.example.com/api"}` or set `API_URL` in the container.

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

`AppConfigService` loads `/config.json` before bootstrap via `provideAppInitializer` and falls back to the build-time `environment.apiUrl`. The container entrypoint generates `/config.json` from the `API_URL` environment variable, so the same image can target different environments without a rebuild:

```bash
docker run -p 8080:8080 \
  -e API_URL=https://bennett-family-api.azurewebsites.net/api \
  ghcr.io/caproni/rockpaperscienceui:latest
```

In Kubernetes, set `API_URL` on the container (see `k8s/deployment.yaml`). nginx serves `/config.json` with `no-cache`.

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
k8s/                  Namespace, Deployment, Service, Route, HPA, PDB, Kustomization
```

## Container & CI/CD

- **CI** (`.github/workflows/ci.yaml`): runs on pull requests and non-main pushes — `npm ci`, lint, unit tests, production build, e2e tests, and blocking `npm audit --omit=dev`.
- **Image build** (`.github/workflows/build-and-deploy.yaml`): the `verify` job gates `build-and-push`, which builds a native `linux/amd64` image with Buildah and pushes both `:<commit-sha>` and `:latest` to GHCR. If you deploy to `arm64` nodes, switch the build to `docker/setup-qemu-action` + `--arch arm64`.
- **Dockerfile**: multi-stage `node:24-alpine` → `nginxinc/nginx-unprivileged:stable-alpine` (UID 101), `npm ci`, `EXPOSE 8080`, `/healthz` healthcheck, and `docker-entrypoint.sh` for runtime config.

## Kubernetes / OpenShift deployment

Apply all manifests with Kustomize (requires the OpenShift `Route` CRD):

```bash
kubectl apply -k k8s/
```

To deploy a specific immutable build pushed by CI:

```bash
kubectl -n rock-paper-science set image deployment/rock-paper-science-ui-app \
  rock-paper-science-ui-app=ghcr.io/caproni/rockpaperscienceui:<commit-sha>
```

`k8s/pdb.yaml` sets `minAvailable: 1`; with `minReplicas: 1` this blocks voluntary node drains, so raise the HPA/deployment `minReplicas` to 2 for high availability.

## Accessibility

Includes a skip-to-content link, `<main>` landmark with focus management on navigation, `aria-current="page"` on active navigation links, semantic headings, `aria-live` alerts, and alt text on images.
