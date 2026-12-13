import { defineConfig, globalIgnores } from "eslint/config";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import reactPlugin from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import prettierPlugin from "eslint-plugin-prettier";
import globals from "globals";

export default defineConfig(globalIgnores(["dist", "node_modules"]), {
  files: ["src/**/*.{js,jsx,ts,tsx}"],
  languageOptions: {
    parser: tsParser,
    parserOptions: { ecmaVersion: "latest", sourceType: "module", ecmaFeatures: { jsx: true } },
    globals: globals.browser,
  },
  plugins: {
    react: reactPlugin,
    "react-hooks": reactHooksPlugin,
    "@typescript-eslint": tsPlugin,
    prettier: prettierPlugin,
  },
  rules: {
    "react/react-in-jsx-scope": "off",
    "prettier/prettier": "error",
    ...tsPlugin.configs.recommended.rules,
    ...reactHooksPlugin.configs.flat.recommended.rules,
    "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    "@typescript-eslint/no-unused-expressions": ["error", { allowTernary: true }],
  },
  settings: { react: { version: "detect" } },
});
