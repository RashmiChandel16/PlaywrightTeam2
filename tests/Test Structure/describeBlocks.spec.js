//test.describe() is used to group related test cases into a logical group or suite.
const { test, expect } = require('@playwright/test');

test.describe('Login Test Suite', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    });

    test('Verify login page title', async ({ page }) => {
        await expect(page).toHaveTitle('OrangeHRM');
    });

    test('Verify username field', async ({ page }) => {
        await expect(page.locator('input[name="username"]')).toBeVisible();
    });

    test('Verify password field', async ({ page }) => {
        await expect(page.locator('input[name="password"]')).toBeVisible();
    });

});

test.describe('Dashboard Tests', () => {

    test('Verify Dashboard', async ({ page }) => {
        // Test code
    });

});

//Nested describe blocks
test.describe('OrangeHRM', () => {

    test.describe('Login Module', () => {

        test('Login Test', async ({ page }) => {
            console.log('Test Executed');
        });

    });

});