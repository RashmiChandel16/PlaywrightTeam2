//Playwright uses fixtures to manage the browser, browser context, page, and test setup.
//A fixture is a feature in Playwright that provides the resources and setup required by a test.
const { test, expect } = require('@playwright/test');

test('Verify login page', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await expect(page).toHaveTitle('OrangeHRM');

});
//hello