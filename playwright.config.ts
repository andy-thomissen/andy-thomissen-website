import { defineConfig, devices } from '@playwright/test';

// Eigen poort, zodat een draaiende `pnpm dev` (4321) nooit per ongeluk getest wordt.
const PORT = 4322;

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}` },
  // Elke test draait op desktop, mobiel (Android en iPhone) en tablet (iPad).
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobiel-android', use: { ...devices['Pixel 7'] } },
    { name: 'mobiel-iphone', use: { ...devices['iPhone 14'] } },
    { name: 'tablet-ipad', use: { ...devices['iPad Mini'] } },
  ],
  webServer: {
    command: `pnpm build && pnpm preview --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
