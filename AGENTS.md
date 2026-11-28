# astro-nano

Astro 5 personal portfolio/blog (Ben Mim Ahmed). Bilingual en/fr, Tailwind, TypeScript strict.

## Commands

- `pnpm install` — lockfile is `pnpm-lock.yaml`
- `pnpm run dev` — dev server (localhost:4321)
- `pnpm run build` — runs `astro check && astro build` (typecheck first; build outputs to `dist/`)
- `pnpm run lint` — `eslint .` (double quotes, semicolons required)
- `pnpm run preview`

PowerShell gotcha: `&&`/`||` are not valid separators. Use `;` or run commands separately.

## Path aliases

`@*` maps to `./src/*` (tsconfig `baseUrl` + `paths`). Import components as `@components/X.astro`, lib as `@lib/wheel`, i18n as `@i18n`.

## i18n / routing

Locales: `en` (default), `fr`. `prefixDefaultLocale: false` → home is `/`, French is `/fr/...`. Use `t(locale, key)` from `@i18n`; add keys to both `en` and `fr` dictionaries in `src/i18n.ts`.

## Blog posts

Content collection `blog` in `src/content/blog/<slug>/index.md`. Frontmatter: `title`, `description`, `date`, `lang` (default `en`), `draft?`. AI posts live under `src/content/blog/ai/<slug>/index.md`. Slug becomes route `/blog/<slug>`.

## Destination wheel

- Data: `src/lib/wheel.ts` (`DESTINATION_WHEEL_DESTINATIONS`, `HOME_DESTINATION`)
- Wheel: `src/components/DestinationWheel.astro` + `DestinationWheelNav.astro`
- Launcher wired into `src/components/Header.astro`
- Portal pages: `src/pages/<dest>.astro` + `src/pages/fr/<dest>.astro`, rendered via `src/components/PortalPage.astro`
- Dark theme is `html.dark` class (toggled in `src/components/Head.astro` via `toggleTheme`); wheel CSS must respect `html.dark`.

## Pre-existing issues (do not fix unless asked)

The `destination-wheel/` folder contains raw Angular source (not part of the Astro build). `astro check` reports type errors there (`@angular/core` missing, spec files) — these are pre-existing and do not block `astro build`.

## MCP servers (opencode.json)

playwright, angular-cli, chrome-devtools, context7, shadcn.
