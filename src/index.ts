import type { OxfmtConfig, SortImportsConfig, SortTailwindcssConfig } from "oxfmt"

export type { OxfmtConfig } from "oxfmt"

export const DEFAULT_IGNORE_PATTERNS = ["**/dist/**", "**/gen/**", "**/generated/**"] as const

export const DEFAULT_TAILWIND_FUNCTIONS = ["cn", "clsx", "cva", "tw"] as const

export const DEFAULT_SORT_IMPORTS: SortImportsConfig = {
  newlinesBetween: false,
  customGroups: [
    {
      groupName: "icons",
      elementNamePattern: ["~icons/**", "virtual:icons/**"],
    },
  ],
  groups: [
    "type-builtin",
    "value-builtin",
    { newlinesBetween: true },
    "type-external",
    "value-external",
    { newlinesBetween: true },
    "icons",
    { newlinesBetween: true },
    ["type-subpath", "type-internal"],
    ["value-subpath", "value-internal"],
    { newlinesBetween: true },
    ["type-parent", "type-sibling", "type-index"],
    ["value-parent", "value-sibling", "value-index"],
    { newlinesBetween: true },
    ["style", "side_effect", "side_effect_style"],
    "unknown",
  ],
}

export const config: OxfmtConfig = {
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: false,
  singleQuote: false,
  jsxSingleQuote: false,
  quoteProps: "as-needed",
  trailingComma: "all",
  arrowParens: "always",
  bracketSameLine: false,
  objectWrap: "preserve",
  proseWrap: "preserve",
  singleAttributePerLine: false,
  endOfLine: "lf",
  insertFinalNewline: true,
  jsdoc: true,
  sortPackageJson: true,
  sortImports: DEFAULT_SORT_IMPORTS,
  ignorePatterns: [...DEFAULT_IGNORE_PATTERNS],
}

const mergeIgnorePatterns = (extra?: string[]): string[] => {
  if (!extra || extra.length === 0) return [...DEFAULT_IGNORE_PATTERNS]
  return [...new Set([...DEFAULT_IGNORE_PATTERNS, ...extra])]
}

const mergeSortImports = (override?: OxfmtConfig["sortImports"]): OxfmtConfig["sortImports"] => {
  if (override === undefined || override === true) return DEFAULT_SORT_IMPORTS
  if (override === false) return false

  return {
    ...DEFAULT_SORT_IMPORTS,
    ...override,
    customGroups: override.customGroups
      ? [...(DEFAULT_SORT_IMPORTS.customGroups ?? []), ...override.customGroups]
      : DEFAULT_SORT_IMPORTS.customGroups,
    groups: override.groups ?? DEFAULT_SORT_IMPORTS.groups,
  }
}

const mergeSortTailwindcss = (
  override?: OxfmtConfig["sortTailwindcss"],
): OxfmtConfig["sortTailwindcss"] => {
  if (override === undefined || override === false) return override
  if (override === true) {
    return { functions: [...DEFAULT_TAILWIND_FUNCTIONS] }
  }
  const merged: SortTailwindcssConfig = {
    functions: [...DEFAULT_TAILWIND_FUNCTIONS],
    ...override,
  }
  return merged
}

export const oxfmt = (overrides: OxfmtConfig = {}): OxfmtConfig => {
  const { ignorePatterns, sortImports, sortTailwindcss, ...rest } = overrides

  const resolvedTailwind = mergeSortTailwindcss(sortTailwindcss)

  return {
    ...config,
    ...rest,
    ignorePatterns: mergeIgnorePatterns(ignorePatterns),
    sortImports: mergeSortImports(sortImports),
    ...(resolvedTailwind === undefined ? {} : { sortTailwindcss: resolvedTailwind }),
  }
}

export default config
