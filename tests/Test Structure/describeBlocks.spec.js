//test.describe() is used to group related test cases into a logical group or suite.
//used for grouping of similar type of tests.
const { test, expect } = require('@playwright/test');

test.describe('Login Test Suite', () => {    //describe block contains multiple tests

    test.beforeEach(async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        console.log('Before Each Hook');
    });

    test('Verify login page title', async ({ page }) => {
        await expect(page).toHaveTitle('OrangeHRM');
        console.log('Login page title verified');
    });

    test('Verify username field', async ({ page }) => {
        await expect(page.locator('input[name="username"]')).toBeVisible();
        console.log('Username field verified');
    });

    test('Verify password field', async ({ page }) => {
        await expect(page.locator('input[name="password"]')).toBeVisible();
        console.log('Password field verified');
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

/*Note: 
beforeAll() → Once per worker.
beforeEach() → Once per test.*/