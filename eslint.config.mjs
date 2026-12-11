import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Metadata image routes render with Satori, which needs a plain <img>.
  // @next/next/no-img-element already skips them on Linux, but its path
  // check fails on Windows (it replaces only the first "\\"), so turn it
  // off for these files explicitly: same result on every OS, no
  // inline disable that CI would flag as unused.
  {
    files: ["src/app/**/{opengraph-image,twitter-image,icon,apple-icon}.{js,jsx,ts,tsx}"],
    rules: { "@next/next/no-img-element": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Project ignores:
    "legacy/**",
    "coverage/**",
    "playwright-report/**",
    ".artifacts/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
