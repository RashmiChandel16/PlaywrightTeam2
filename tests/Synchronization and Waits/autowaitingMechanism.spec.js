/*
Auto-waiting means Playwright automatically waits for an element to become ready before performing an action on it.
Imagine you are testing a login page.
1. You open the login page.
2. The username field takes 2 seconds to load.
3. Your test tries to enter the username.
In Playwright, many actions automatically wait for the required conditions before proceeding.
You don't need to add a fixed wait like waitForTimeout(2000).
*/
const { test, expect } = require('@playwright/test');

test('Verify login using auto waiting', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    // Playwright automatically waits for username field
    await page.locator('#username').fill('student');

    // Playwright automatically waits for password field
    await page.locator('#password').fill('Password123');

    // Playwright automatically waits for submit button
    await page.locator('#submit').click();

    // Verify successful login
    await expect(page).toHaveURL(/logged-in-successfully/);  //playwright url assertion
    await page.waitForTimeout(5000);

});