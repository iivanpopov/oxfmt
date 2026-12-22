# @iivanpopov/oxfmt

This package exports a shared [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) configuration for [Vite+](https://viteplus.dev) (`vite.config.ts`) and `oxfmt.config.ts`. It has no runtime dependencies.

## Install

```bash
pnpm add -D @iivanpopov/oxfmt
```

## Usage

### Use with Vite+

Pass `oxfmt()` to the `fmt` field in `vite.config.ts`:

```ts
import { oxfmt } from "@iivanpopov/oxfmt"
import { defineConfig } from "vite-plus"

export default defineConfig({
  fmt: oxfmt(),
})
```

Pass an object to override defaults. The helper appends `ignorePatterns` without duplicates, merges `sortImports.customGroups`, and expands `sortTailwindcss: true` with `cn`, `clsx`, `cva`, and `tw`:

```ts
import { oxfmt } from "@iivanpopov/oxfmt"
import { defineConfig } from "vite-plus"

export default defineConfig({
  fmt: oxfmt({
    ignorePatterns: ["**/.agents/**"],
    sortTailwindcss: true,
  }),
})
```

### Use with `oxfmt.config.ts`

Re-export the default configuration object:

```ts
export { default } from "@iivanpopov/oxfmt"
```

Call `oxfmt()` to pass project options:

```ts
import { oxfmt } from "@iivanpopov/oxfmt"

export default oxfmt({
  svelte: true,
})
```

## Defaults

- Layout: `printWidth: 100`, `tabWidth: 2`, `useTabs: false`, `endOfLine: "lf"`, `insertFinalNewline: true`.
- Syntax: `semi: false`, `singleQuote: false`, `jsxSingleQuote: false`, `quoteProps: "as-needed"`.
- Diffs: `trailingComma: "all"`, `arrowParens: "always"`, `bracketSameLine: false`, `objectWrap: "preserve"`, `proseWrap: "preserve"`, `singleAttributePerLine: false`.
- Formatters: `jsdoc: true`, `sortPackageJson: true`.
- Imports (`sortImports`): places type imports above value imports inside each layer, with one blank line between layers (`builtin`, `external`, `icons`, `subpath`/`internal`, `relative`, `styles`/`side-effects`).
- Ignores (`ignorePatterns`): `["**/dist/**", "**/gen/**", "**/generated/**"]`.

## License

ISC
