import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 40_000,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  expect: { timeout: 40_000 },
  reporter: 'html',
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  use: {
    headless: !!process.env.CI,
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});