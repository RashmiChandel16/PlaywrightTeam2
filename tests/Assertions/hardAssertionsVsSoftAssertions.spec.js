//The main difference is what happens to the test execution when an assertion fails.
//A Hard Assertion means that if an assertion fails, Playwright immediately stops executing the remaining steps of that test case.

/*const {test, expect} = require('@playwright/test');

test('Hard Assertion', async({page}) => {
    await page.goto("https://blinkit.com/");
    await page.locator('.location-box').click();
    await page.locator('.bFHCDW').click();
    await expect(page.locator('.login-phone__input.input')).toBeVisible();
    console.log("step1 completed");
    await page.locator('.login-phone__input.input').fill('9910754604');
    console.log('step2 completed');
});
*/

//A Soft Assertion means that even if an assertion fails, Playwright continues executing the remaining steps of the test case.
//In Playwright, we use: expect.soft()

/*
const { test, expect } = require('@playwright/test');

test('Soft Assertion', async ({ page }) => {

    await page.goto('https://example.com');

    await expect.soft(page.locator('#username')).toBeVisible();

    console.log('Step 1 completed');

    await page.locator('h1').isVisible();

    console.log('Step 2 completed');

});
*/

/*Hard Assertion	            Soft Assertion
Uses expect()	                Uses expect.soft()
Stops test execution on failure	Continues test execution
Fails immediately	            Records failure
Remaining steps are skipped	    Remaining steps continue
Default assertion	            Explicitly specified
*/