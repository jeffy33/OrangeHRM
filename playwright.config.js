// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

    testDir: './tests',

    testMatch: ['**/*.spec.js', '**/*.test.js'],

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: 'html',

    use: {
        trace: 'on-first-retry',
    },

    projects: [

        {
            name: 'setup',
            testMatch: /auth\.setup\.js/,
        },

        {
            name: 'chromium',
            testMatch: ['**/*.spec.js', '**/*.test.js'],
            use: {
                ...devices['Desktop Chrome'],
                storageState: 'playwright/auth/auth.json',
            },
            dependencies: ['setup'],
        },

        {
            name: 'firefox',
            testMatch: ['**/*.spec.js', '**/*.test.js'],
            use: {
                ...devices['Desktop Firefox'],
            },
        },

        {
            name: 'webkit',
            testMatch: ['**/*.spec.js', '**/*.test.js'],
            use: {
                ...devices['Desktop Safari'],
            },
        },

    ],

});