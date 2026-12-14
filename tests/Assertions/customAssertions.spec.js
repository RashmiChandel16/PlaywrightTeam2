/*A custom assertion is a verification condition that we create ourselves when the built-in assertions don't directly cover our specific requirement.
Suppose your application displays a product price:
$150
Your requirement is:
The product price must be greater than $100.
Playwright has built-in assertions like toHaveText() and toBeVisible(), but we can write our own JavaScript condition to verify that the price is greater than 100.*/

const {test, expect} = require('@playwright/test');

test('custom assertion example', async({page}) => {

    await page.goto('https://example.com');

    let productPrice = 150;

    expect(productPrice > 100).toBeTruthy();

});

test('Product discount validation', async ({ page }) => {

    await page.goto('https://www.amazon.in/');
    let price = 150;
    if (price > 100) {
        expect(price).toBeGreaterThan(100);
        console.log('Product is eligible for discount');
    } else {
        console.log('Product is not eligible for discount');
    }

});

test('Verify product discount eligibility', async ({ page }) => {

    await page.goto('https://www.amazon.in/');

    // Suppose we have retrieved the product price
    let productPrice = 1500;

    // Custom validation
    let discountEligible = productPrice >= 1000;

    expect(discountEligible).toBe(true);

    console.log('Product is eligible for discount');

});

test('Verify successful login using custom assertion', async ({ page }) => {

    // Open login page
    await page.goto('https://practicetestautomation.com/practice-test-login/');

    // Enter username
    await page.locator('#username').fill('student');

    // Enter password
    await page.locator('#password').fill('Password123');

    // Click on Submit button
    await page.locator('#submit').click();

    // Get current URL
    const currentURL = page.url();

    // Custom assertion
    expect(currentURL.includes('/logged-in-successfully/')).toBe(true);

    console.log('Login successful!');

});

/*
toHaveURL() is a built-in Playwright assertion.
currentURL.includes('/dashboard') is JavaScript validation logic.
expect(...).toBe(true) uses Playwright's assertion library to verify our custom condition.
*/

//try using function, write reusable assertion 