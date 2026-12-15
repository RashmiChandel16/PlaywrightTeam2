/*Test tagging means assigning labels to tests so that
we can categorize and execute specific groups of tests instead of running the entire test suite.
For example, in an SDET project, we may have:
- Smoke tests
- Regression tests
- Sanity tests
- Login tests
- Payment tests
Playwright supports tagging using the tag option.*/

const { test, expect } = require('@playwright/test');

test('Verify login functionality', { tag: '@smoke' }, async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    console.log('Login test executed');
});

//Add multiple tags
test('Check login functionality', { tag: ['@smoke', '@regression'] }, async ({ page }) => {

    console.log('Login test executed');

});


//Eg:
test('Login Test', { tag: '@smoke' }, async ({ page }) => {
    console.log('Smoke test');
});

test('Payment Test', { tag: '@regression' }, async ({ page }) => {
    console.log('Regression test');
});

test('Dashboard Test', { tag: '@smoke' }, async ({ page }) => {
    console.log('Dashboard test');
});

/*Note: 
npx playwright test --grep "@smoke"
npx playwright test --grep "@regression"
npx playwright test --grep "@smoke|@regression"
Run tests that do not have the Smoke tag: npx playwright test --grep-invert @smoke */

//check for AND operator: npx playwright test --grep "(?=.*@smoke)(?=.*@regression)"