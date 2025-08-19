import { defineConfig, devices } from "@playwright/test";

const dotenv = require("dotenv");
const path = require("path");
const envFile = process.env.ENV === "staging" ? ".env.staging" : ".env.dev";
dotenv.config({ path: path.resolve(__dirname, envFile), quiet: true });

export default defineConfig({
  timeout: 40_000,
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 3 : undefined,
  reporter: "html",
  use: {
    trace: "retain-on-failure",
    video: "off",
    screenshot: "on",
  },
  globalSetup: require.resolve("./helpers/globalSetup.js"),

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    {
      name: "Mobile Safari",
      use: { ...devices["iPhone 16"] },
      testDir: "./tests/prypcoMortgage",
    },

    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],
});
