const js = require('@eslint/js');
const globals = require('globals');
const playwright = require('eslint-plugin-playwright');
const tseslint = require('typescript-eslint');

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
      'no-restricted-syntax': ['error', {
         selector: "ExpressionStatement > AwaitExpression > CallExpression[callee.property.name=/^(isVisible|isChecked|isEnabled|isHidden|isDisabled)$/]",
        message: 'Do not call isVisible/isChecked as a bare statement. Use await expect(locator).toBeVisible() or similar.',
        }],

    },
   
  },
  {
    // Strict rules for new tests only. Legacy tests are left alone for now.
    files: ['tests/new/**/*.js'],
    rules: {
      'playwright/no-raw-locators': 'error',
    },
  },
    // ---- TypeScript (ts/ folder) ----
  ...tseslint.configs.recommendedTypeChecked.map((config) => ({ ...config, files: ['ts/**/*.ts'] })),
  {
    files: ['ts/**/*.ts'],
    languageOptions: {
      globals: { ...globals.node },
      parserOptions: { projectService: true, tsconfigRootDir: __dirname },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    settings: {
      playwright: {
        globalAliases: {
          test: ['customtest'],
        },
      },
    },
  },
  {
    ...playwright.configs['flat/recommended'],
    files: ['ts/tests/**/*.ts'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': 'error',
      'playwright/missing-playwright-await': 'error',
      'playwright/no-raw-locators': 'warn',
    },
  },
];