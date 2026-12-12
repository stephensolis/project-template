import { defineConfig, devices } from "@playwright/test";

const baseURL = "https://localhost:14000";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 1 : 0,
  reporter: "list",
  use: {
    baseURL,
    ignoreHTTPSErrors: true,
    trace: "on-first-retry"
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "scripts/start",
    cwd: "..",
    url: `${baseURL}/api/status`,
    ignoreHTTPSErrors: true,
    reuseExistingServer: !process.env["CI"],
    timeout: 100_000,
    gracefulShutdown: { signal: "SIGTERM", timeout: 10_000 }
  }
});
