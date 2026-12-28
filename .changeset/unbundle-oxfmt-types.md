---
"@iivanpopov/oxfmt": patch
---

Stop bundling `oxfmt` type definitions into `dist/index.d.ts` and bump `vite-plus` to `^1.12.0` (`oxfmt@0.84.0`) so consumers on newer `vite-plus` versions do not hit type incompatibilities on `svelte.sortOrder`.
