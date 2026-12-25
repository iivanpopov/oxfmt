import { oxlint } from "@iivanpopov/oxlint"
import { defineConfig } from "vite-plus"

import { oxfmt } from "./src/index"

export default defineConfig({
  pack: {
    entry: ["src/index.ts"],
    format: "esm",
    dts: true,
    deps: {
      alwaysBundle: ["oxfmt"],
      onlyBundle: ["oxfmt"],
    },
    clean: true,
    platform: "neutral",
    fixedExtension: false,
  },
  test: {
    include: ["src/**/*.test.ts"],
  },
  fmt: oxfmt(),
  lint: oxlint({
    vitePlus: true,
    vitest: true,
    overrides: [
      {
        files: ["src/index.ts"],
        rules: {
          "import/no-default-export": "off",
        },
      },
    ],
  }),
})
