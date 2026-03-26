import { defineConfig, devices } from '@playwright/test';
 
export default defineConfig({
  testDir: './tests',
  //timeout: 5 * 1000,
  retries: 2,
  fullyParallel: false, // Set to false to run cases in sequence for easier debugging
  reporter: [
    ["line"],
    ["html"],
    ["allure-playwright", { resultsDir: "allure-results" }],
  ],
  use: {
    video: 'on',
    // This ensures the video size matches a standard desktop screen
    viewport: { width: 1280, height: 720 },
    //launchOptions: {
    //slowMo: 3000,
     //},
 
    trace: 'on-first-retry',
    screenshot: 'on',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Webkit'] } },
  ],
});
 