/*
-An explicit wait means we instruct Playwright to wait for a particular condition before moving to the next step.
-For example:
Imagine you click the Login button.
After clicking:
The application takes 3 seconds to process the login.
A success message appears.
You want to verify that message.
Instead of waiting for a fixed 3 seconds, you can explicitly wait until the success message becomes visible.
-Explicit wait using locator.waitFor()
Syntax:
await locator.waitFor({
    state: 'visible',
    timeout: 10000
});
*/

const { test, expect } = require('@playwright/test');

test('Verify login using explicit wait', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    // Create locators
    const username = page.locator('#username');
    const password = page.locator('#password');
    const loginButton = page.locator('#submit');

    // Enter username
    await username.fill('student');

    // Enter password
    await password.fill('Password123');

    // Click login button
    await loginButton.click();

    // Create success message locator
    const successMessage = page.locator('.post-title');

    // Explicit wait
    await successMessage.waitFor({
        state: 'visible',
        timeout: 10000
    });

    // Verify success message
    await expect(successMessage).toContainText('Logged In Successfully');

});

/*
Different ways to use explicit waits
Method	                 Purpose
locator.waitFor()	     Wait for an element state
page.waitForURL()	     Wait until the URL matches
page.waitForLoadState()	 Wait for a page load state
page.waitForResponse()	 Wait for a network response
page.waitForEvent()      
-Example:
/*await page.waitForURL('/logged-in-successfully/');
This waits until the browser navigates to the expected URL.

Explicit wait vs hard wait vs auto-waiting:
Type	        Example	                   How it works
Auto-waiting	locator.click()	           Waits for actionability conditions
Explicit wait	locator.waitFor()	       Waits for a specified condition
Hard wait	    page.waitForTimeout(3000)  Waits for a fixed 3 seconds

Note: Playwright already has auto-waiting for actions and auto-retrying assertions. Use explicit waits when you need to wait for a particular state or event. Avoid unnecessary hard waits.

Explicit waits in Playwright are used to wait for a specific condition before executing the next step. For example, we can use locator.waitFor() to wait until an element becomes visible, hidden, attached or detached.
*/

//CHECK 60 LINE THERE & USE **/ AND /
//explicit wait more example

