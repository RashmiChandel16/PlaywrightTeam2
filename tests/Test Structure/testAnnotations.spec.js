//Test annotations help us control how Playwright executes tests and provide additional information about tests.

//test.only() – Run only selected tests
const { test, expect } = require('@playwright/test');

test('Test 1 - Login', async ({ page }) => {
    console.log('Login Test');
});

test.only('Test 2 - Dashboard', async ({ page }) => {
    console.log('Dashboard Test');
});

test('Test 3 - Profile', async ({ page }) => {
    console.log('Profile Test');
});

test.describe.only('Login Suite', () => {
    // Tests inside this describe block
});

//test.skip() – When you don't want a test to execute, use .skip()
test('Verify login', async ({ page }) => {
    console.log('Login Test');
});

test.skip('Verify payment', async ({ page }) => {
    console.log('Payment Test');
});

test('Verify dashboard', async ({ page }) => {
    console.log('Dashboard Test');
});

test('Mobile test', async ({ page, browserName }) => {

    test.skip(browserName === 'firefox', 'Not supported in Firefox');

    // Test steps
});

//test.fail() – Expect a test to fail
//Eg: Because we expect the incorrect login test to fail.
test.fail('Verify incorrect login', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator('input[name="username"]').fill('Admin');

    await page.locator('input[name="password"]').fill('wrongpassword');

    await page.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(/dashboard/);

});

//test.fixme(): when a test is not ready to execute because of a known issue or incomplete implementation.
//Note: The test will be marked as Fixme and its body will not execute.
test.fixme('Verify forgot password', async ({ page }) => {

    // Functionality is not ready yet

    await page.goto('https://example.com');

});

//test.slow() – Increase test timeout
//Note: test.slow() triples the test timeout.
test('Verify large file upload', async ({ page }) => {

    test.slow();

    await page.goto('https://example.com');

    // Upload and verification steps

});

test('Large data test', async ({ page, browserName }) => {

    test.slow(browserName === 'chromium');

    // Test steps
});

