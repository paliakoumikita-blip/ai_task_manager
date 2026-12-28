import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx,mts}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { args: "all", argsIgnorePattern: "^_", ignoreRestSiblings: true },
      ],
      "import/no-duplicates": "error",
      "import/no-cycle": ["error", { ignoreExternal: true }],
      "import/no-restricted-paths": [
        "error",
        {
          basePath: import.meta.dirname,
          zones: [
            {
              target: "./shared",
              from: ["./app", "./modules", "./server"],
              message:
                "Keep shared utilities and UI independent of the product.",
            },
            {
              target: "./server",
              from: [
                "./app",
                "./modules",
                "./shared/components",
                "./shared/ui",
                "./shared/hooks",
              ],
              message:
                "Keep server infrastructure independent of modules and UI.",
            },
            {
              target: "./modules",
              from: "./app",
              message: "Compose feature modules in the App Router.",
            },
            {
              target: "./app",
              from: "./server/mocks",
              message:
                "Read mocks through the owning module's server operations.",
            },
          ],
        },
      ],
    },
  },
  // Next.js уже исключает .next, out, build и next-env.d.ts.
  globalIgnores([
    "dist/**",
    "coverage/**",
    "storybook-static/**",
    "playwright-report/**",
    "test-results/**",
    "blob-report/**",
    "playwright/.auth/**",
    ".local/**",
  ]),
]);

export default eslintConfig;
