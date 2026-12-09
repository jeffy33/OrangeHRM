export class OrangeHRMloginpage {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // Login locators
        this.usernamefield = page.locator('input[name="username"]');
        this.passwordfield = page.locator('input[name="password"]');
        this.loginbtn = page.locator('button[type="submit"]');

        // Dashboard and logout locators
        this.dropdownimg = page.locator('.oxd-userdropdown-img');
        this.logoutbtn = page.locator(':text-is("Logout")');
    }

    async setValues(user, pass) {
        await this.usernamefield.fill(user);
        await this.passwordfield.fill(pass);
    }

    async loginclick() {
        await this.loginbtn.click();
    }

    async logoutclick() {
        await this.logoutbtn.click();
    }
}