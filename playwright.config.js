import "dotenv/config";
import { defineConfig, devices } from "@playwright/test";

const STUDENT_AUTH_FILE = "playwright/.auth/student.json";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,

  reporter: [
    ["list"],
    ["html", {
      outputFolder: "playwright-report",
      open: "never"
    }]
  ],

  use: {
    baseURL: process.env.BASE_URL || "http://localhost:5173",
    trace: "on-first-retry",
    screenshot: "only-on-failure"
  },

  projects: [
    {
      name: "setup",
      testMatch: /.*\.setup\.js/
    },
    {
      name: "chromium",
      dependencies: ["setup"],
      use: {
        ...devices["Desktop Chrome"],
        storageState: STUDENT_AUTH_FILE
      }
    }
  ]
});
