import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/auth/auth.json';

setup('authenticate', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await expect(page.locator('input[name="username"]')).toBeVisible();

    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');

    await page.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(/dashboard\/index/);

    await expect(page.locator('.oxd-userdropdown-img')).toBeVisible();

    await page.context().storageState({ path: authFile });

});