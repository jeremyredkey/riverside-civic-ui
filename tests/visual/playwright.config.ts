import { defineConfig, devices } from '@playwright/test';

/** Placeholder visual regression configuration. Wire snapshot paths when baselines exist. */
export default defineConfig({
  testDir: './specs',
  snapshotPathTemplate: '{testDir}/__snapshots__/{projectName}/{arg}{ext}',
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
