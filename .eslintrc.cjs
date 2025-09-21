// module.exports = {
//   root: true,
//   env: {
//     browser: true,
//     es2021: true,
//     node: true,
//     jest: true,
//   },
//   parser: '@typescript-eslint/parser',
//   parserOptions: {
//     ecmaVersion: 2023,
//     sourceType: 'module',
//     ecmaFeatures: {
//       jsx: true,
//     },
//   },
//   plugins: ['react', '@typescript-eslint'],
//   extends: [
//     'eslint:recommended',
//     'plugin:react/recommended',
//     'plugin:@typescript-eslint/recommended',
//     'prettier',
//   ],
//   settings: {
//     react: {
//       version: 'detect',
//     },
//   },
//   rules: {
//     'react/react-in-jsx-scope': 'off',
//     '@typescript-eslint/explicit-module-boundary-types': 'off',
//   },
// };

// .eslintrc.cjs ❌ (usa require, rompe)
// .eslintrc.js ✅ (usa export default)

export default {
  parser: "@typescript-eslint/parser",
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "prettier"
  ],
  settings: {
    react: { version: "detect" }
  },
  rules: {}
}