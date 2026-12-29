# Recommendations: RockPaperScienceUi

Review of the Angular application, test setup, Docker/nginx packaging, CI workflow, Kubernetes manifests, and repo hygiene.

**Status (updated 2026-12-29):** ✅ **All 5 priorities completed.** Every item in Sections 1–6 has been implemented. **Deployment was simplified on 2026-12-29:** the site is static, so the Docker/GHCR/Kubernetes pipeline was replaced with GitHub Pages (`.github/workflows/deploy.yaml`); Sections 5–6 below remain as the historical record of the container-based setup.

| Command | Baseline (`30e92b1`) | Current |
| --- | --- | --- |
| Node.js | 18 (Docker) / 22.11 (local) | **24** (Docker, CI, local via portable Node 24.24.0) |
| Angular | 14.3.0 (EOL) | **22.3.4** (standalone, lazy routes, signals) |
| `npm run build -- --configuration=production` | Succeeds; 3 Bootstrap CSS selector warnings | ✅ Succeeds; ~628 kB initial + 9 lazy chunks, no warnings |
| `npm run lint` | **Fails** — `Cannot find builder "@angular-devkit/build-angular:tslint"` | ✅ **Passes** (ESLint 10 flat config + `@angular-eslint` 22) |
| `npm run format:check` | Not configured | ✅ **Passes** (Prettier 3, `.prettierrc` / `.prettierignore`) |
| Unit tests (`npm run test:ci`) | **6 failed, 14 succeeded** | ✅ **37 succeeded** |
| `npm run e2e` | **Broken** (Protractor, missing deps, stale specs) | ✅ **4 passed** (Playwright) |
| `npm audit --omit=dev` | **9 vulnerabilities: 4 high, 5 moderate** | ✅ **0 vulnerabilities** (blocking CI gate) |
| Container build (`Dockerfile`) | Ubuntu 20.04 / Node 18, `npm install`, root nginx | `node:24-alpine` + `nginxinc/nginx-unprivileged:stable-alpine`, `npm ci`, runtime config entrypoint; **not built locally** — no container runtime on this machine |

---

## 1. Critical fixes (broken today) — ✅ COMPLETED (2026-12-28)

### 1.1 Replace the broken TSLint setup with ESLint ✅
- Migrated through `@angular-eslint` 14 → 22, replaced `.eslintrc.json` with `eslint.config.js` (ESLint 10 flat config, `app-rps` prefix), removed `tslint.json`/`codelyzer`/`tslint`, and standardized all component selectors on `app-rps-*`.

### 1.2 Fix the 6 failing unit tests ✅
- Added `provideHttpClient(withXhr())` + `provideHttpClientTesting()` to service/component specs, `provideRouter([])` for `RouterLink` components, valid `AppComponent` assertions, and behavior tests for HTTP, signals, filtering, alerts, interceptor, and blog detail. **37/37 pass.**

### 1.3 Repair or remove the stale Protractor e2e setup ✅
- Replaced Protractor with Playwright (`playwright.config.ts`, `e2e/app.spec.ts`), removed old e2e files and target, and added e2e to CI. **4/4 pass.**

### 1.4 Fix `BlogReadService` error handling, completion, and subscription leak ✅
- `readBlog()` returns `Observable<Blog[]>` via `map`/`tap`/`catchError`/`shareReplay`, propagates HTTP/API errors, clears cached content on failure; `getBlog()` returns a defensive copy; `MetaComponent` uses signals + `takeUntil`/`OnDestroy`.

### 1.5 Fix the Kubernetes HPA target and image tag mismatch ✅
- Fixed `k8s/hpa.yaml` target name; `k8s/deployment.yaml` uses `:latest` by default; workflow renamed "Build and Push Image", pushes `:<sha>` and `:latest` with lowercased `${{ github.repository }}` and `--password-stdin`; added `ci.yaml` and documented `kubectl set image` rollouts in `README.md`.

---

## 2. Security and dependencies — ✅ COMPLETED (2026-12-28)

- ✅ **Upgrade Angular out of EOL.** Sequential 14 → **22.3.4**, TypeScript 6.0.3, `@angular/build:application`, `@angular-eslint` 22.9.0, ESLint 10, `zone.js` 0.15.1; updated `zone.js` imports, removed deprecated `baseUrl`, fixed Karma target and `async()` usage. **0 audit findings.**
- ✅ **Remove unused/bloat dependencies.** Removed `d3`, `@types/d3`, `@angular/cdk`, `@angular/forms`, `@angular/animations`; removed global Bootstrap JS script in favor of importing `Collapse` where used (`@types/bootstrap` added).
- ✅ **Make the API URL configurable at runtime.** `AppConfigService` + `/config.json` via `provideAppInitializer`; `docker-entrypoint.sh` writes config from `API_URL` (set in `k8s/deployment.yaml`); nginx serves `/config.json` `no-cache`; all services use `AppConfigService.apiUrl`.
- ✅ **Add security headers in `nginx.conf`.** CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `server_tokens off;`; `rel="noopener noreferrer"` on external links.
- ✅ **Sanitize query parameters.** `HttpParams().set('blog_id', id)` in update/delete services.
- ✅ **Tighten types.** Generic `ApiResponse<T = unknown>`, typed service return types, `Partial<Blog>` patch, typed `Alert` model.

---

## 3. Code quality and architecture — ✅ COMPLETED (2026-12-28)

- ✅ **Alert component wired up.** `AlertService` (signals, auto-dismiss, `dismiss`/`clear`), `AlertWindowComponent` with Bootstrap dismissible alerts and `aria-live="polite"`, and `httpErrorInterceptor` (skips `/config.json`) registered in `main.ts`.
- ✅ **Navbar direct DOM manipulation removed.** Uses `Collapse.getOrCreateInstance(...).hide()` from `bootstrap`; `aria-label` on `<nav>` and `aria-current="page"` on active links; `[routerLinkActiveOptions]="{ exact: true }"` on brand link.
- ✅ **Dead code removed from `MetaComponent`.** Unused window dimensions, resize listener, and `filteredBlogs` removed; state converted to signals with computed filtering.
- ✅ **Standalone + lazy loading.** All components standalone; `bootstrapApplication` + `app.routes.ts` with `loadComponent`, route titles, and scroll restoration.
- ✅ **Duplicated category components consolidated.** Five identical title-only shells replaced with one data-driven `CategoryComponent` configured by route `data.title`.
- ✅ **HTTP interceptor** for centralized error alerts (above).
- ✅ **Karma coverage path** updated to `./coverage/rock-paper-science-ui`; added `ChromeHeadlessNoSandbox` launcher.

---

## 4. UI, content, and accessibility — ✅ COMPLETED (2026-12-28)

- ✅ **Meta page delivers blog summary.** Blog cards (title, author, theme, sub-theme, tags, "Read article" link), theme filter dropdown, count, loading/empty/error states; new `blog/:id` route with `BlogDetailComponent` rendering `blog_parts`, images/captions, and references, plus "Article not found" fallback.
- ✅ **HTML/Bootstrap grid fixes.** Disclaimer moved out of `<h1>`, nested `.row` blocks wrapped in `.col-12`, unfinished Docker sentence completed in `computing-code.component.html`.
- ✅ **Footer visibility and layout.** Moved footer into `AppComponent`, switched to flex `min-height: 100vh` layout with readable contrast, updated copyright to 2026.
- ✅ **404 page fixed.** `no-page-image:hover` selector corrected, local `src/assets/footprints.jpeg`, visible "Page not found" heading/message and link home.
- ✅ **Accessibility.** Skip-to-content link, `<main id="main-content" tabindex="-1">` with focus management on `NavigationEnd`, `aria-current="page"` on active nav links, `<meta name="description">` and Open Graph tags.
- ✅ **CSS cleanup.** Removed unused `.btn-primary`, `.link-icon:hover`, and `html, body` component-level rules; replaced inline styles with classes.
- ✅ **Static content/external references.** API URL runtime-configurable, 404 image hosted locally, copyright updated; contact email remains in footer as site owner information.

---

## 5. Docker, nginx, CI, and Kubernetes — ⬜ OPEN (partial progress)

### 5.1 Dockerfile (`Dockerfile`, `.dockerignore`, `docker-entrypoint.sh`) — ✅ COMPLETED
- `npm ci` with lockfile, `.dockerignore`, `node:24-alpine` builder + `nginxinc/nginx-unprivileged:stable-alpine` runtime, non-root UID 101, `EXPOSE 8080`, `HEALTHCHECK`, `/docker-entrypoint.sh` generating `/config.json` from `API_URL`.

### 5.2 nginx (`nginx.conf`, `nginx-security-headers.conf`) — ✅ COMPLETED
- `listen 8080`, `server_tokens off`, `/healthz`, `/config.json` (`no-cache`), 404 for missing static/assets with SPA fallback, gzip, `Cache-Control`, security headers.

### 5.3 GitHub Actions (`.github/workflows/build-and-deploy.yaml`, `ci.yaml`) — ✅ COMPLETED
- ✅ CI checks on `pull_request` and `push` (Node 24, `npm ci`, lint, unit tests, production build, e2e, blocking `npm audit --omit=dev`); `verify` job (`needs: verify`) gates image publishing; `--password-stdin`, lowercased `${{ github.repository }}`, `:<sha>` + `:latest`, concurrency control.
- ✅ **QEMU decision:** removed the privileged QEMU setup and switched to a native `linux/amd64` Buildah build. If the target cluster uses `arm64`, switch to `docker/setup-qemu-action` + `--arch arm64` (documented in workflow comment and README).

### 5.4 Kubernetes manifests (`k8s/`) — ✅ COMPLETED
- ✅ Probes on `/healthz`, `securityContext`, `emptyDir` mounts, `imagePullPolicy`, `API_URL` env var, fixed HPA target, named Service port `http` referenced by Route.
- ✅ Added `PodDisruptionBudget` (`minAvailable: 1`; caveat: raise `minReplicas` to 2 for high availability so node drains are not blocked).
- ✅ Added `namespace.yaml` and `kustomization.yaml` (`kubectl apply -k k8s/`) and consistent `app.kubernetes.io/*` labels across all manifests.

---

## 6. Repo hygiene and documentation — ✅ COMPLETED

- ✅ **Rewrote `README.md`** with project overview, tech stack, Node 24 prerequisite, scripts, runtime `API_URL` config, API contract & authoring workflow, project structure, container/CI/CD, Kustomize deployment, and accessibility notes.
- ✅ **Fixed `.gitignore`**: removed the `package-lock.json` ignore and added `.venv/`.
- ✅ **Removed `src/assets/.gitkeep`.**
- ✅ **Script ergonomics**: added `build:prod`, `format`, `format:check`; added Prettier 3 config (`.prettierrc`, `.prettierignore`) and formatted the repo.

---

## Suggested priority order

1. ✅ **Unblock quality gates:** ESLint, unit tests, Playwright, CI on PRs. *(Completed 2026-12-28)*
2. ✅ **Fix runtime/deployment blockers:** `BlogReadService`, HPA target, image tags, Docker `npm ci`/`.dockerignore`, nginx hardening, probes & securityContext, CI gating. *(Completed 2026-12-28)*
3. ✅ **Modernize & secure:** Angular 22 LTS, runtime API config, `HttpParams`, typed services, unused dependency cleanup, standalone + lazy routes, ESLint 10, Node 24. *(Completed 2026-12-28)*
4. ✅ **Build out the product:** Meta blog listing/filtering + article detail, consolidated categories, AlertService + HTTP error interceptor, footer/404/HTML fixes, accessibility. *(Completed 2026-12-28)*
5. ✅ **Polish:** README rewrite, `.gitignore` lockfile/`.venv`, remove `.gitkeep`, `build:prod` + Prettier, kustomize/namespace manifests + labels, `PodDisruptionBudget`, native `amd64` QEMU decision, API contract & blog authoring docs. *(Completed 2026-12-28)*

---

## Follow-up (outside original scope)

- Verify the first CI container build end-to-end (no Docker/Buildah runtime was available locally) and confirm cluster architecture (`amd64` vs `arm64`).
- Consider an authenticated admin/authoring UI for creating and editing blog posts, since content is currently authored against the backend API.
- Revisit CSP `connect-src` when adding new API hosts, and `style-src 'unsafe-inline'` if Angular component styles can be externalized.
