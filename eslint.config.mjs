import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "output/**",
      "tmp/**",
      "public/**",
      "next-env.d.ts",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // React-PDF Image elements are PDF primitives, not HTML images.
    files: ["src/components/resume/*Document.tsx"],
    rules: { "jsx-a11y/alt-text": "off" },
  },
  {
    // The App Router root layout shares these fonts with every page.
    files: ["src/app/layout.tsx"],
    rules: { "@next/next/no-page-custom-font": "off" },
  },
];

export default eslintConfig;
