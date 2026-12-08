---
paths:
  - "app/**"
  - "components/**"
---

# Styling and theme tokens

- Editor colours are theme tokens in `app/globals.css` (`fill-chip`, `stroke-wire`, `bg-panel`, …). To add a new token, define the CSS var in `:root`, define it again in the dark-mode block, and map it under `@theme inline` as `--color-*`.
- Block colours are the exception: they live in `BLOCK_PALETTE` in `lib/editor/chips.ts` and are applied inline with `light-dark()`, so they don't depend on the stale-CSS problem below.
- Site pages (home, 404, loading, errors) have an always-dark oscilloscope look from `components/site/Bench.tsx` (`Graticule`, `PANEL`, the buttons, `StatusPage`). Their root element carries the `.scope` class from `globals.css`, which re-points the shared tokens (`canvas`, `grid`, `line`, `panel`, `accent`, `sig-*`, `plot-*`, `chip*`) to phosphor-on-black, so the home page previews in `components/home/` turn dark with them, whatever the system theme. The tools themselves still follow the system theme. Phosphor green (`accent`) is the site accent and red is for errors. Each tool is a scope channel (`--ch1` Logic, `--ch2` Bits & Logic, `--ch3` Signals): a home page card and its nav link set `--accent` and `--sig-1` to their channel colour, so buttons and previews inside follow. The `scope-*` helper classes (glow, trace glow, button glow, scanlines, blinking cursor) are in `globals.css` too, so the stale-CSS problem below affects site pages.
- The home page's background is a scope in XY mode: `components/home/Lissajous.tsx` draws a turning Lissajous figure on a canvas, fading each frame instead of clearing it for a phosphor afterglow; the maths (ratios, timing, placement) is in `lib/site/lissajous.ts`. It reads `--accent` and `--grid` from the `.scope` tokens once on mount, and draws one still figure under `prefers-reduced-motion`. The home page passes `grid={false}` to `Graticule`, since the figure has its own centre axes.
- Stale CSS: the dev server sometimes misses `globals.css` edits and keeps serving the old CSS (even plain `:root` vars go missing). Re-save the file with a real content change; restarting `pnpm dev` alone may not help, because the stale CSS can survive a restart. A new token that's missing breaks anything built on it with no visible error (e.g. a gradient that uses `var(--canvas-glow)` silently disappears). To check what is actually served, curl the `.css` chunk linked from `/dls` and grep it for the var.
