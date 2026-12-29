import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  nextPlugin.configs["core-web-vitals"],
  {
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  globalIgnores([
    ".next/**",
    ".next-account-test/**",
    "out/**",
    "coverage/**",
    "test-results/**",
    "playwright-report/**",
    "verification-artifacts/**",
    "next-env.d.ts",
  ]),
]);
