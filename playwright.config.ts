import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright Test Configuration
 *
 * This configuration file sets up:
 * - Test execution settings
 * - Browser configurations
 * - Reporting mechanisms
 * - Timeouts and retries
 */

export default defineConfig({
  testDir: "./tests",

  /* Maximum time one test can run for */
  timeout: 30000,

  /* Maximum time to wait for expect() assertions */
  expect: {
    timeout: 5000,
  },

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI */
  /* Locally: Run with 1 worker for sequential execution (or set to number of CPU cores for parallel) */
  workers: process.env.CI ? 1 : 1,

  /* Reporter configuration - Multiple reporters for comprehensive feedback */
  reporter: [
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["list"],
    ["json", { outputFile: "test-results/results.json" }],
    ["junit", { outputFile: "test-results/junit.xml" }],
  ],

  /* Shared settings for all the projects below */
  use: {
    /* Base URL to use in actions like `await page.goto('')` */
    baseURL: "https://www.saucedemo.com",

    /* Collect trace when retrying the failed test */
    trace: "on-first-retry",

    /* Screenshot on failure */
    screenshot: "only-on-failure",

    /* Video on failure */
    video: "on",

    /* Action timeout */
    actionTimeout: 10000,

    /* Navigation timeout */
    navigationTimeout: 30000,
    headless: false,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 720 },
      },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
