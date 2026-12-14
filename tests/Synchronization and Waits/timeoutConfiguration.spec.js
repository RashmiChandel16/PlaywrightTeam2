//A timeout is the maximum amount of time Playwright will wait for a particular operation or condition to complete.
/*For example:
- How long should Playwright wait for a test to finish?
- How long should it wait for an element to become visible?
- How long should it wait for a button click to complete?
- How long should it wait for a page to navigate?
If the operation does not complete within the configured time, Playwright throws a timeout error and the test fails.
Important types of timeouts:
Timeout	            Default	                    Purpose
Test timeout	    30 seconds	                Maximum time for a test to finish
Expect timeout	    5 seconds	                Maximum time for an assertion to pass
Action timeout	    0 (no separate limit)	    Maximum time for actions such as click and fill
Navigation timeout	0 (no separate limit)	    Maximum time for navigation actions
Important: A timeout of 0 means no separate timeout is set for that category. The overall test timeout can still limit how long the test runs.

1. test timeout
Suppose your login test takes longer than 30 seconds. By default, Playwright will stop the test when its test timeout is reached.
You can increase the test timeout for an individual test: */
const { test, expect } = require('@playwright/test');
test('Login test', async ({ page }) => {

    test.setTimeout(60000); // 60 seconds

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await page.locator('#username').fill('student');
    await page.locator('#password').fill('Password123');
    await page.locator('#submit').click();

    await expect(page).toHaveURL(/logged-in-successfully/);

});

/*
2. expect timeout
Suppose you want Playwright to wait up to 10 seconds for a success message to become visible.
await expect(page.locator('.success-message')).toBeVisible({
    timeout: 10000
});
If the element becomes visible within 10 seconds, the assertion passes. Otherwise, it fails.
Note: You can also configure the default expect timeout for all assertions in your project.

3. Action timeout
Suppose you want Playwright to wait up to 10 seconds for a button click to succeed.
await page.locator('#submit').click({
    timeout: 10000
});
Playwright waits for the button to become actionable, including being visible, stable, enabled, and able to receive events.
If it cannot click the button within 10 seconds, it throws a timeout error.

4. Navigation timeout
Suppose a website takes longer to load after clicking the Login button.
await page.goto('https://practicetestautomation.com/practice-test-login/', {timeout: 30000} );
This allows up to 30 seconds for the navigation.
You can also configure the default navigation timeout for a page:
page.setDefaultNavigationTimeout(30000);
This applies to navigation operations on that page.

5. Configure timeouts globally in playwright.config.js
Instead of specifying timeouts in every test, you can configure them centrally.
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    use: {
        actionTimeout: 10000,
        navigationTimeout: 30000,
        headless: false
    }

});

Configuration	            Meaning
timeout: 60000	            Each test gets up to 60 seconds
expect.timeout: 10000	    Assertions get up to 10 seconds
actionTimeout: 10000	    Actions get up to 10 seconds
navigationTimeout: 30000	Navigation gets up to 30 seconds
headless: false	            Browser opens visibly
Note: This is useful when you want consistent timeout settings across your automation framework.

7. Practical comparison: Where should you use which timeout?
Imagine you are automating a login scenario:
test('Login test', async ({ page }) => {

    test.setTimeout(60000);

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await page.locator('#username').fill('student', {
        timeout: 10000
    });

    await page.locator('#password').fill('Password123');

    await page.locator('#submit').click({
        timeout: 10000
    });

    await expect(page).toHaveURL(/logged-in-successfully/, {
        timeout: 10000
    });

});

Notice the difference:
- test.setTimeout() controls the overall test duration.
- fill({ timeout }) controls how long that action can wait.
- click({ timeout }) controls how long the click can wait.
- expect(..., { timeout }) controls how long the assertion retries.

*/
