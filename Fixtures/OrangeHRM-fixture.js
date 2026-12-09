import { test as base, expect } from '@playwright/test';
import { OrangeHRMloginpage } from '../Pages/OrangeHRMloginpage.js';
import { OrangeHRMDBpage } from '../Pages/OrangeHRMDBpage.js';

export const test = base.extend({
    // Login fixture
    login: async ({ page }, use) => {
        const loginPage = new OrangeHRMloginpage(page);
        await use(loginPage);
    },
    

    // Dashboard fixture
    orangeHRMDBpage: async ({ page }, use) => {
        const dashboardPage = new OrangeHRMDBpage(page);
        await use(dashboardPage);
    },
});

export { expect };