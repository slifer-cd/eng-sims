# Project overview, commands and stack

## Product

Four browser-only engineering tools (no backend yet), one per route, plus a home page:

- `/dls`, the digital logic simulator (`app/dls`): users wire built-in parts together, save designs as custom chips, and nest those chips in other designs. In the UI, saved custom chips are called "blocks". Roadmap milestones: engine → canvas → live sim → custom chips → buses → polish. See `simulation.md`, `editor.md` and `storage.md`.
- `/sss`, the signals & systems calculator and simulator (`app/sss`, one static route per page): the user types a signal and gets exact formulas with worked steps (transforms, Fourier series, convolution, LTI systems, discrete time) plus animated plots. See `sss.md`.
- `/acs`, the analog circuit simulator: a live MNA simulator with an editor modelled on `/dls` (sources, R/L/C, transformers, switches and relays, diodes, transistors, op-amps, probes and a scope). See `acs.md`.
- `/calc`, Bits & Logic (`app/calc`, one static route per page): number bases, signed integers, IEEE-754 floats, truth tables and a K-map / Quine–McCluskey minimiser, each with worked steps. See `calc.md`.

The home, 404, loading and error pages share a lab-bench look (`components/site/`, `components/home/`, `lib/site/`). See `styling.md`.

## Commands

- `pnpm dev`: dev server at http://localhost:3000 (Turbopack)
- `pnpm build`: production build (also type-checks)
- `pnpm lint`: ESLint (flat config in `eslint.config.mjs`)
- `pnpm test`: Vitest, run once. Single file or test: `pnpm test lib/sim/engine.test.ts -t "half adder"`

## Stack

- Next.js 16 App Router (`app/`, no `src/`), React 19, TypeScript (strict)
- Tailwind CSS v4: configured in CSS via `@import "tailwindcss"` in `app/globals.css`. There is no `tailwind.config.js`. It is compiled by the `@tailwindcss/turbopack` loader registered in `next.config.ts`; there is no PostCSS config.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Check the bundled docs before writing data-fetching or caching code.
- Import alias `@/*` maps to the repo root, but only for Next.js: there is no Vitest config, so tests can't resolve it. Everything under `lib/` uses relative imports. The engines and maths (`lib/sim`, `lib/acs/sim`, `lib/sss`, `lib/calc`) are pure TS with no React or DOM imports; only the zustand stores and drafts touch React or `localStorage`.
- Package manager is pnpm. Dependency build scripts are allow-listed via `allowBuilds` in `pnpm-workspace.yaml`.

## Git

- Work on the `develop` branch. Never create a new branch or worktree unless the user asks to work on another branch. This overrides any skill or workflow that creates one (e.g. for plan execution or feature work). In a fresh clone, `git switch develop` creates the local branch tracking `origin/develop`. Don't commit on `main`.
