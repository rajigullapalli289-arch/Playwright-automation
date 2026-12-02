const js = require('@eslint/js');
const globals = require('globals');
const playwright = require('eslint-plugin-playwright');

module.exports = [
  { ignores: ['node_modules/', 'playwright-report/', 'test-results/', 'allure-report/', 'allure-results/', 'blob-report/', 'cucumber-report.html'] },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: { ...globals.node } },
  },
  {
    // your config files use import syntax
    files: ['playwright.config*.js'],
    languageOptions: { sourceType: 'module' },
  },
  {
  files: ['tests/**/*.js'],
  languageOptions: { globals: { ...globals.browser } },
},
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.js'],
    settings: {
    playwright: {
      globalAliases: { test: ['customtest'] },
    },
  },
    
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': 'error',
      'playwright/missing-playwright-await': 'error',
    },
  },
];