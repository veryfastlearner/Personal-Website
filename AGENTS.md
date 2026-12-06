# astro-nano

Astro 5 personal portfolio/blog for Ben Mim Ahmed. Bilingual en/fr, Tailwind, TypeScript strict.

The interest portals are different views of **one portfolio for one person**. They are not separate websites, separate identities, or independent designs. Every portal uses the same header, footer, layout, sections, components, typography, colors, animations, responsive behavior, dark/light mode, and localization. Only the content changes.

## Commands

- `pnpm install` — lockfile is `pnpm-lock.yaml`
- `pnpm run dev` — dev server (localhost:4321)
- `pnpm run build` — runs `astro check && astro build` (typecheck first; build outputs to `dist/`)
- `pnpm exec astro build` — build without the pre-existing Angular `astro check` errors (see below)
- `pnpm run lint` — `eslint .` (double quotes, semicolons required)
- `pnpm exec eslint src` — lint only the Astro app source
- `pnpm run preview` — serves the last `dist/` build; rebuild before trusting it. Verify live UI changes on `pnpm run dev` instead.

PowerShell gotcha: `&&`/`||` are not valid separators. Use `;` or run commands separately.

Do not commit or push unless explicitly asked.

## Path aliases

`@*` maps to `./src/*` (tsconfig `baseUrl` + `paths`). Import components as `@components/X.astro`, lib as `@lib/wheel`, i18n as `@i18n`.

## i18n / routing

Locales: `en` (default), `fr`. `prefixDefaultLocale: false` → home is `/`, French is `/fr/...`. Use `t(locale, key)` from `@i18n`; add keys to both `en` and `fr` dictionaries in `src/i18n.ts`.

Never hardcode English strings in French pages, including wheel panel text or aria labels. Use `t()` or the localized getters in `@lib/wheel`.

## Interest portals

- Typed config: `src/lib/wheel.ts` (`InterestId`, `CONTENT_INTEREST_IDS`, `getWheelDestination(s)`, `getHomeWheelDestination`, `getInterestRoute`).
- Interests: `cybersecurity`, `dev`, `ai`, `data`, `physics`. `cybersecurity` is the default portfolio at `/` — there is no separate `/cybersecurity` page. The Home hub and the Cyber wheel segment both route to `/` (or `/fr/`).
- Routes: `/`, `/fr/`, and `/<interest>` / `/fr/<interest>` for the other four interests. Use only these slugs; do not invent routes or reuse old country routes. The wheel derives routes from config and localizes them with `localizePath`.
- Portal pages: `src/pages/<interest>.astro` and `src/pages/fr/<interest>.astro` (dev, ai, data, physics), each rendering `<PortalPage locale={...} destination={...} />`.
- `src/components/PortalPage.astro` mirrors `Home.astro` exactly: heading, interest-specific description, latest posts, work experience, recent projects, contact. It shares `src/components/sections/` (`PostsSection`, `WorkSection`, `ProjectsSection`, `ContactSection`) with `Home.astro` so no layout is duplicated. Do not add sections that Home does not have (no skills/tools block). Empty interests show localized empty states; never invent content to fill a section.
- Wheel: `DestinationWheel.astro` + `DestinationWheelNav.astro`, launched from `Header.astro`. The active interest flows `PageLayout` → `Header` → `DestinationWheelNav` → `DestinationWheel`. Wheel labels, copy, and routes are localized; do not redesign the wheel's visuals.
- Dark theme is the `html.dark` class (toggled in `src/components/Head.astro` via `toggleTheme`); wheel CSS respects `html.dark`.

## Typography and navigation state (recent fixes)

- UI font is Inter, article prose is Lora (`@fontsource` imports in `Head.astro`, `prose-p:font-serif` in `global.css`). Keep the committed heading classes (`font-semibold`, `text-2xl font-semibold` on post/project titles). Do not reintroduce `.page-title` / `.post-title` / `.hero-title` or fluid `clamp()` sizes — that typography change was deliberately reverted to the latest commit.
- Astro's `ClientRouter` replaces every `<html>` attribute on client-side navigation, wiping `html.dark` (and `scrolled`). `Head.astro` must call `preloadTheme()` again in its `astro:after-swap` handler; its `is:inline` script is not re-executed after the first load, so state restored only at initial load will be lost on the next navigation.
- Bundled `<script>`s in `DestinationWheel.astro` / `DestinationWheelNav.astro` also do not re-run after a ClientRouter swap: both re-init on `astro:page-load` with `AbortController` cleanup and re-read the current `data-*` config. Binding wheel listeners only at first load leaves segments dead after any header navigation. Wheel navigation intentionally uses full `window.location.assign`; keep it that way.

## Blog posts, projects, work, and filtering

Content collections: `blog`, `projects`, `work` in `src/content/`. Frontmatter includes `lang` (default `en`), `draft?`, and `interests: ContentInterestId[]` (default `["cybersecurity"]`). Blog posts live in `src/content/blog/<slug>/index.md`; AI posts live under `src/content/blog/ai/<slug>/index.md`; the slug becomes the route `/blog/<slug>`.

Filter every portal's posts, projects, and work by the active interest: `entry.data.interests.includes(interestId)`. Do not copy content into another interest just to fill a section. Current non-default assignments: `src/content/blog/ai/recap-workshop/index.md` → `["ai"]`; `src/content/blog/fr/fibre-optique-connectique-et-soudure/index.md` → `["physics"]`; `src/content/work/en|fr/junior-entreprise.md` → `["dev"]`. The Home/cyber portal's "Latest posts" (`Home.astro`) is restricted to `cybersecurity` or `ai` interests — physics/dev/data posts must never appear there.

Archive indexes (`/blog`, `/projects`, `/work`) accept `?interest=<id>`; `src/components/InterestFilter.astro` filters the rendered cards client-side. Portal "See all" links and header nav links preserve that query parameter. Query parameters are not new routes. Article/project cards must strip the `fr/` slug prefix (`ArrowCard.astro` does this).

## Validation and pre-existing issues (do not fix unless asked)

The `destination-wheel/` folder contains raw Angular source (not part of the Astro build). `astro check` reports type errors there (`@angular/core` missing, spec files); `eslint .` reports style errors there too. These are pre-existing and do not block `astro build`. Use `pnpm exec astro build` and `pnpm exec eslint src` to validate only the Astro app.

For client-side state fixes (theme, wheel, nav), verify in a browser on `pnpm run dev`: set dark/light, click through several routes including `/fr/...`, and confirm `document.documentElement.classList` and the computed background still match. Playwright MCP is available for this.

## MCP servers (opencode.json)

playwright, angular-cli, chrome-devtools, context7, shadcn.
