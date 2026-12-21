# Repository Agent Rules (ELEMENTA)

These rules apply to AI coding agents and contributors working in `berryhill/elementa`.

## 1. Project Overview

Bilingual (`es` default, `en`) Next.js 16 (App Router, Turbopack, `output: "standalone"`) + React 19 + TypeScript website for **ELEMENTA ORIGINS 2027** (`elementafestival.com`). Includes:
- Localized landing (`/es`, `/en`), credits (`/es/credits`, `/en/credits`), and custom 404 recovery routes.
- Email signup dialog (`POST /api/signup`) persisted to MongoDB (`elementa.subscribers`).
- Privacy-minimized Google Analytics (`G-D6NRX54EQP`).
- Multi-arch Docker packaging (`Dockerfile`), Helm chart (`helm/`), and GitHub Actions CI/CD (`.github/workflows/`).

## 2. Git Worktree & Delivery Workflow

- **Never edit directly on `main`.** Keep the root `main` checkout clean at all times.
- **Always use a dedicated git worktree and branch** from latest `origin/main`:
  ```sh
  git worktree add -b <type>/<short-slug> .worktrees/<short-slug> main
  ```
  Use branch prefixes `feat/`, `fix/`, `refactor/`, `docs/`, `chore/`, `ci/`, or `ops/`.
- **Clean up after merge:**
  ```sh
  git worktree remove .worktrees/<short-slug>
  git worktree prune
  ```
- **Production auto-deploy on `main`:** Every push or merge to `main` runs `.github/workflows/release.yml` (CI -> multi-arch GHCR image build/push -> `scripts/deploy.py` atomic Helm upgrade to `elementafestival.com`). For docs-only or agent-config merges where a live production rollout is unnecessary, let PR `CI` go green and include `[skip ci]` in the merge commit subject.

## 3. Codebase Map

- `src/proxy.ts` — Next.js 16 proxy (replaces `middleware.ts`): injects trusted `x-elementa-locale` header from the URL path and rewrites invalid top-level locale paths to `/404` with HTTP 404.
- `src/app/` — Root layout (`layout.tsx`), `/` -> `/es` redirect (`page.tsx`), `[lang]/page.tsx`, `[lang]/credits/page.tsx`, `404/page.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`, `api/signup/route.ts`, and `globals.css`.
- `src/content/festival.ts` — Single source of truth for festival metadata (`festivalStartDate`/`festivalEndDate`: `2027-02-19`..`2027-02-20`, `announcementAt`: `2026-10-15T00:00:00-05:00`) and all `es`/`en` copy.
- `src/components/` — `Countdown.tsx` (SSR snapshot + reduced-motion handling + expired fallback), `Signup.tsx` (native `<dialog>`, 12s abort timeout, full confirmation view), `SectionEntrance.tsx` (background-only arrival focus animation), `GoogleAnalytics.tsx`.
- `src/lib/` — `site.ts` (stage/origin/publication gate), `localization.ts` (locale parsing, metadata, OG/Twitter cards, GA context), `countdown.ts`, `signup.ts` (pure HTTP/validation handler), `subscribers.ts` (lazy pooled MongoDB writer), `analytics.ts`.
- `helm/` — Deployment, Service, ServiceAccount, Ingress (`elementafestival.com`, NGINX + `letsencrypt-http`), `values.yaml`, `values.schema.json`, and `test-chart.py`.
- `scripts/` — `deploy.py` (fail-closed Secret/Helm rollout), `inspect_ingress.py`, `inspect_signup.py`, `social-cards.py`.
- `.github/workflows/` — `ci.yml`, `release.yml`, `ingress-inspect.yml`, `signup-inspect.yml`.
- `tests/` — Unit tests (`*.test.mjs`), delivery tests (`delivery_test.py`), HTTP 404 tests (`tests/http/not-found.test.mjs`), and Playwright E2E suites (`*.e2e.mjs`).

## 4. Verification Commands

Run the full offline CI parity suite before opening or merging a PR:

```sh
SITE_STAGE=preview SITE_ORIGIN=https://elementafestival.com \
FESTIVAL_FACTS_APPROVED=false ANNOUNCEMENT_INSTANT_APPROVED=false \
NEXT_TELEMETRY_DISABLED=1 PYTHONDONTWRITEBYTECODE=1 \
bash -lc 'npm test && npm run typecheck && npm run build && python3 helm/test-chart.py && python3 -m unittest discover -s tests -p "delivery*.py" -v'
```

For UI, routing, signup, accessibility, or analytics changes, also verify against a built server (`npm run start -- --hostname 127.0.0.1 --port 3107`):
- `PREVIEW_URL=http://127.0.0.1:3107 npm run test:browser`
- `PREVIEW_URL=http://127.0.0.1:3107 npm run test:a11y`
- `PREVIEW_URL=http://127.0.0.1:3107 npm run test:hydration`
- `PREVIEW_URL=http://127.0.0.1:3107 npm run test:signup`
- `BASE_URL=http://127.0.0.1:3107 node tests/analytics.e2e.mjs` (mocks GA4 and blocks off-origin traffic)
- `ELEMENTA_TEST_ORIGIN=http://127.0.0.1:3107 node --test tests/http/not-found.test.mjs`
- Additional targeted E2E checks: `tests/entrance.e2e.mjs`, `tests/modal-style.e2e.mjs`, `tests/release-alignment.e2e.mjs`, `tests/social.e2e.mjs`.
- Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` when using a system Chrome/Chromium binary.

## 5. Critical Invariants & Gotchas

- **Double-gated preview / noindex:** `SITE_STAGE=preview` (`noindex, nofollow`) is enforced in both `src/lib/site.ts` (`getSiteConfig()`) and `helm/templates/deployment.yaml` + `helm/values.schema.json`. Do not weaken or bypass this gate without explicit public-launch approval across both app and chart.
- **Signup & MongoDB contract:** `POST /api/signup` enforces strict `Origin` matching `SIGNUP_ALLOWED_ORIGIN` (no trailing slash; never trust `X-Forwarded-*`), `Sec-Fetch-Site: same-origin` when present, exact JSON keys `{email, locale, consent: true}`, and a streamed 2 KiB limit. Data writes to `elementa.subscribers` (`_id = normalized lowercase email`, `$setOnInsert`, `consentVersion = elementa-updates-promotions-v2`, `w: 'majority'`). Production authentication uses `MONGODB_AUTH_SOURCE=admin` via Helm `mongodbAuthSource`. Never log driver errors, URIs, or submitted emails.
- **Google Analytics privacy contract:** See [ANALYTICS.md](ANALYTICS.md). Tag `G-D6NRX54EQP` initializes only on `/es`, `/en`, and `/credits` routes with `send_page_view: false`, clean allowlisted paths, no query/fragment/referrer data, ad/Google signals disabled, and zero signup/form exposure. Avoid unmocked browser test runs against the live tag if test traffic must not reach Google.
- **Docs drift note:** [ANALYTICS.md](ANALYTICS.md), [docs/deployment.md](docs/deployment.md), and `src/` are authoritative over older paragraphs in [README.md](README.md) (which still mention GA4 disabled and `elementa-updates-v1`).
- **Countdown expiry:** `festival.announcementAt` (`2026-10-15T00:00:00-05:00`) is separate from festival dates (`2027-02-19`..`2027-02-20`). At or after `announcementAt`, `countdownValues()` returns `null` and renders the expired status (`#release-state`) rather than negative digits.
- **Brand assets & social cards:** Never AI-generate or redraw ELEMENTA marks. Regenerate `public/assets/elementa-social-{es,en}-v1.jpg` only with `python3 scripts/social-cards.py` (Pillow + DejaVu Sans).
- **Local repo quirks:**
  - `docs/` is gitignored (E2E scripts write to `docs/verification/`), while `docs/deployment.md` is tracked (`git add -f` is needed for tracked files under `docs/`).
  - Running `next dev` mutates `next-env.d.ts` to import `.next/dev/types/...`; never commit that dev-only diff.
  - Root `<html>` uses `suppressHydrationWarning` intentionally to tolerate browser-extension root attributes; keep descendant hydration strict and locale server-owned.

## 6. Security & Secret Hygiene

- **Public repository:** Never commit or print secrets, connection strings, kubeconfigs, tokens, personal identifiers, or internal infrastructure/host details.
- Preserve `scripts/deploy.py` fail-closed guarantees: mode-0600 temp kubeconfig, secrets passed only via stdin, immutable `elementa-runtime-<hash>` Secret snapshots for clean Helm rollback, and scrubbed error output.
- Never force-push or rewrite shared `main` history.
