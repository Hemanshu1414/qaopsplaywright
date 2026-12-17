import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  timeout: 60000,

  fullyParallel: true,

  retries: 1,

  use: {

    baseURL: 'https://opensource-demo.orangehrmlive.com',

    navigationTimeout: 45000,

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure',

    video: 'retain-on-failure'

  },

  reporter: [
    ['html']
  ]

});