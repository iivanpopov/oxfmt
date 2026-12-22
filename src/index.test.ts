import { format } from "vite-plus/fmt"
import { expect, it } from "vite-plus/test"

import defaultConfig, {
  config,
  DEFAULT_IGNORE_PATTERNS,
  DEFAULT_SORT_IMPORTS,
  DEFAULT_TAILWIND_FUNCTIONS,
  oxfmt,
} from "./index"

it("exports default config equal to named config", () => {
  expect(defaultConfig).toBe(config)
  expect(config.semi).toBe(false)
  expect(config.singleQuote).toBe(false)
  expect(config.jsxSingleQuote).toBe(false)
  expect(config.quoteProps).toBe("as-needed")
  expect(config.printWidth).toBe(100)
  expect(config.jsdoc).toBe(true)
  expect(config.sortPackageJson).toBe(true)
  expect(config.ignorePatterns).toEqual([...DEFAULT_IGNORE_PATTERNS])
})

it("oxfmt() merges ignorePatterns without duplicates and preserves defaults", () => {
  const resolved = oxfmt({
    ignorePatterns: ["**/.agents/**", "**/dist/**"],
    astro: true,
  })

  expect(resolved.ignorePatterns).toEqual([
    "**/dist/**",
    "**/gen/**",
    "**/generated/**",
    "**/.agents/**",
  ])
  expect(resolved.astro).toBe(true)
  expect(resolved.singleQuote).toBe(false)
})

it("oxfmt() merges sortImports customGroups and allows disabling sortImports", () => {
  const withCustom = oxfmt({
    sortImports: {
      customGroups: [{ groupName: "virtual", elementNamePattern: ["virtual:*"] }],
    },
  })

  expect(withCustom.sortImports).toMatchObject({
    groups: DEFAULT_SORT_IMPORTS.groups,
    customGroups: [
      { groupName: "icons", elementNamePattern: ["~icons/**", "virtual:icons/**"] },
      { groupName: "virtual", elementNamePattern: ["virtual:*"] },
    ],
  })

  const disabled = oxfmt({ sortImports: false })
  expect(disabled.sortImports).toBe(false)
})

it("oxfmt() expands sortTailwindcss: true with default helper functions", () => {
  const enabled = oxfmt({ sortTailwindcss: true })
  expect(enabled.sortTailwindcss).toEqual({
    functions: [...DEFAULT_TAILWIND_FUNCTIONS],
  })

  const custom = oxfmt({
    sortTailwindcss: { stylesheet: "./src/app.css", preserveDuplicates: true },
  })
  expect(custom.sortTailwindcss).toEqual({
    functions: [...DEFAULT_TAILWIND_FUNCTIONS],
    stylesheet: "./src/app.css",
    preserveDuplicates: true,
  })
})

it("formats TypeScript code, keeps types above values within each layer, and uses double quotes", async () => {
  const input = [
    `import './global.css';`,
    `import { helper } from './helper';`,
    `import type { Helper } from './helper';`,
    `import { api } from '#app/api';`,
    `import Icon from '~icons/lucide/plus';`,
    `import { z } from 'zod';`,
    `import type { Foo } from 'zod';`,
    `import fs from 'node:fs';`,
    `import type { Stats } from 'node:fs';`,
    ``,
    `export const run = (value: Foo, stats: Stats, h: Helper) => {`,
    `  return { fs, z, Icon, api, helper, value, stats, h, "normal": 1, "content-type": "text/plain", text: "Don't stop" };`,
    `};`,
    ``,
  ].join("\n")

  const result = await format("example.ts", input, oxfmt())

  expect(result.errors).toEqual([])
  expect(result.code).toBe(
    [
      `import type { Stats } from "node:fs"`,
      `import fs from "node:fs"`,
      ``,
      `import type { Foo } from "zod"`,
      `import { z } from "zod"`,
      ``,
      `import Icon from "~icons/lucide/plus"`,
      ``,
      `import { api } from "#app/api"`,
      ``,
      `import type { Helper } from "./helper"`,
      `import { helper } from "./helper"`,
      ``,
      `import "./global.css"`,
      ``,
      `export const run = (value: Foo, stats: Stats, h: Helper) => {`,
      `  return {`,
      `    fs,`,
      `    z,`,
      `    Icon,`,
      `    api,`,
      `    helper,`,
      `    value,`,
      `    stats,`,
      `    h,`,
      `    normal: 1,`,
      `    "content-type": "text/plain",`,
      `    text: "Don't stop",`,
      `  }`,
      `}`,
      ``,
    ].join("\n"),
  )
})

it("does not emit duplicate blank lines when optional import layers are absent", async () => {
  const input = [
    `import { helper } from "./helper"`,
    `import { z } from "zod"`,
    ``,
    `export const ok = [z, helper]`,
    ``,
  ].join("\n")

  const result = await format("minimal.ts", input, oxfmt())

  expect(result.errors).toEqual([])
  expect(result.code).toBe(
    [
      `import { z } from "zod"`,
      ``,
      `import { helper } from "./helper"`,
      ``,
      `export const ok = [z, helper]`,
      ``,
    ].join("\n"),
  )
})
