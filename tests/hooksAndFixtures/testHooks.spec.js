/*Test hooks are special functions that allow us to execute some code before or after tests automatically.
For example, suppose you have 5 login tests.
Before every test, you need to:
- Open the browser page.
- Navigate to the login URL.
- Perform some common setup.
Instead of writing the same code in all 5 tests, we use Test Hooks.*/

//to manage how and when tests are executed, we can use the following hooks: 
//for eg: for every test we want to launch url for that we can create separate test. and login & logout is required for every test.
//to achieve reusability

/*
open app   --->beforeAll()

login      -->beforeEach()
 find products
logout     -->afterEach()

login
 add to cart
logout

close app
*/

//Note: we can write hooks inside describe block or outside describe block. If we write hooks inside describe block then it will execute only for that describe block. If we write hooks outside describe block then it will execute for all the tests in the file.



//beforeEach()
const { test, expect } = require('@playwright/test');

test.describe('Login Tests', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        console.log('Before Each Hook');

    });

    test('Verify username field', async ({ page }) => {
        await expect(page.locator('input[name="username"]')).toBeVisible();
    });

    test('Verify password field', async ({ page }) => {
        await expect(page.locator('input[name="password"]')).toBeVisible();
    });

    test('Verify login button', async ({ page }) => {
        await expect(page.locator('button[type="submit"]')).toBeVisible();
    });

});

//afterEach()
test.describe('Login Tests', () => {

    test.afterEach(async ({ page }) => {
        console.log('Test execution completed');
    });

    test('Test 1', async ({ page }) => {
        console.log('Executing Test 1');
    });

    test('Test 2', async ({ page }) => {
        console.log('Executing Test 2');
    });

});

//beforeAll()  :  It executes only once before all tests in the group.
test.describe('Login Tests', () => {

    test.beforeAll(async () => {
        console.log('Before All Hook');
    });

    test('Test 1st', async ({ page }) => {
        console.log('Executing Test 1');
    });

    test('Test 2nd', async ({ page }) => {
        console.log('Executing Test 2');
    });

    test('Test 3rd', async ({ page }) => {
        console.log('Executing Test 3');
    });

});

//afterAll() : It executes once after all tests in the group have finished.
test.describe('Login Tests', () => {

    test.afterAll(async () => {
        console.log('After All Hook');
    });

    test('Test one', async ({ page }) => {
        console.log('Executing Test 1');
    });

    test('Test two', async ({ page }) => {
        console.log('Executing Test 2');
    });

});