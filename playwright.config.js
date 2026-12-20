import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "test",
  testMatch: "**/*.spec.js",
  timeout: 30000,
  fullyParallel: true,
  workers: 3,
  use: {
    baseURL: process.env.BASE_URL || "http://127.0.0.1:8097",
    browserName: process.env.TEST_BROWSER || "chromium",
    channel: process.env.BROWSER_CHANNEL || undefined,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 945 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
    },
  ],
});
