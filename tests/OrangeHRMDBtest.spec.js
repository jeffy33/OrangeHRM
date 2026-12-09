import { test, expect } from '../Fixtures/OrangeHRM-fixture.js';

test.describe('OrangeHRMDBpage', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    });

    test('Verify Dashboard header', async ({ orangeHRMDBpage }) => {
        await expect(orangeHRMDBpage.dashboardheading).toHaveText('Dashboard');
    });

    test('Validate Time at Work, My Actions and Quick Launch widgets', async ({ orangeHRMDBpage }) => {
    
        await expect(orangeHRMDBpage.timeatworktxt).toHaveText('Time at Work');
        await expect(orangeHRMDBpage.myactionstxt).toHaveText('My Actions');
        await expect(orangeHRMDBpage.Quicklaunchtxt).toHaveText('Quick Launch');
    });
});