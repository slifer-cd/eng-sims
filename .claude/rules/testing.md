---
paths:
  - "**/*.test.ts"
  - "**/test-utils.ts"
---

# Tests

- Each tool has its own helpers, so import the one next to the code under test:
  - `/dls`: `CircuitBuilder` / `makeChip` / `library` from `lib/sim/test-utils.ts`.
  - `/acs`: a different `CircuitBuilder` from `lib/acs/test-utils.ts` (see `acs.md`).
  - `/sss`: `sig` / `an` (parse + analyze), `close`, `num`, `samplePoints` from `lib/sss/test-utils.ts`.
- Tests use relative imports: Vitest has no `@/` alias.
- Tests run IndexedDB code through `fake-indexeddb/auto`.
