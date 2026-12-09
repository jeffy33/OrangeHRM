import { test, expect } from '../Fixtures/OrangeHRM-fixture.js';

test.describe("LOGIN AND LOGOUT", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(process.env.BASEURL);
    });

    test("Invalid login", async ({ page, login }) => {

        await login.setValues("ar123@", "123");
        await login.loginclick();

        await expect(page.locator('.oxd-alert-content-text'))
            .toHaveText('Invalid credentials');

    });

    test("Logout", async ({ page, login }) => {

        // Use the authenticated session saved in auth.json
        await expect(page).toHaveURL(/dashboard/);

        await login.dropdownimg.click();
        await login.logoutclick();

        await expect(page).toHaveURL(/auth\/login/);
        await expect(login.usernamefield).toBeVisible();

    });

});