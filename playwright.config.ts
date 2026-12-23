import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000,
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:4323',
    headless: true,
  },
  webServer: {
    command: 'npm run preview -- --port 4323',
    url: 'http://localhost:4323',
    reuseExistingServer: true,
  },
});
