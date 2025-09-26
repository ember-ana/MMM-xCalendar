import { defineConfig } from "eslint/config"
import globals from "globals"
import js from "@eslint/js"
import json from "@eslint/json"
import css from "@eslint/css"
import stylistic from "@stylistic/eslint-plugin"

const stylisticConfig = stylistic.configs.customize({
  indent: 2,
  quotes: "double",
  semi: false,
  jsx: false,
  blockSpacing: false,
  braceStyle: "stroustrup",
  commaDangle: "always-multiline",
  pluginName: "style",
})

const jsRules = {
  "curly": ["error", "multi"],
  "padded-blocks": ["error", "never"],
  "prefer-arrow-callback": "error",
  "prefer-const": "error",
  "prefer-destructuring": "error",
  "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
  "no-empty": ["error", { allowEmptyCatch: true }],
  "style/arrow-parens": ["error", "as-needed", { requireForBlockBody: true }],
  "style/arrow-spacing": ["error"],
  "style/brace-style": ["error", "stroustrup"],
  "style/comma-dangle": ["error", "only-multiline"],
  "style/comma-spacing": "error",
  "style/comma-style": "error",
  "style/eol-last": "error",
  "style/function-call-spacing": "error",
  "style/indent": ["error", 2],
  "style/linebreak-style": "error",
  "style/no-multiple-empty-lines": ["error", { max: 2, maxEOF: 1, maxBOF: 0 }],
  "style/no-trailing-spaces": "error",
  "style/no-whitespace-before-property": "error",
  "style/operator-linebreak": ["error", "before"],
  "style/quotes": ["error", "double"],
  "style/semi": ["error", "never"],
}


export default defineConfig([
  {
    files: ["**/*.css"],
    plugins: { css },
    language: "css/css",
    extends: [css.configs.recommended],
    rules: {
      "css/no-invalid-properties": "off"
    },
  },
  {
    files: ["**/*.json"],
    ignores: ["package-lock.json"],
    plugins: { json },
    language: "json/json",
    extends: [json.configs.recommended],
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      globals: {
        ...globals.browser,
        ...globals.node,
        config: "readonly"
      }
    },
    extends: [js.configs.recommended, stylisticConfig],
    plugins: { js, style: stylistic },
    rules: {
      ...jsRules
    },
  },
  {
    files: ["**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      globals: {
        ...globals.node
      },
      sourceType: "module"
    },
    extends: [js.configs.recommended, stylisticConfig],
    plugins: { js, style: stylistic },
    rules: {
      ...jsRules
    },
  },
])
