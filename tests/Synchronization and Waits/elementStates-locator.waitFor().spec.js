/*
locator.waitFor() is a Playwright method that makes your test wait until a particular element reaches a specified state.
-Suppose you click the Login button. After successful login, a success message appears after 2 seconds.
You want Playwright to wait until that success message becomes visible before continuing.
You can use locator.waitFor().
Syntax:
await locator.waitFor({
    state: 'visible',
    timeout: 5000
});

Four important states:
Playwright supports four states in locator.waitFor():
State	    Meaning
attached	Element is present in the DOM
detached	Element is removed from the DOM
visible	    Element becomes visible
hidden	    Element becomes hidden or is removed from the DOM

A. Attached
await page.locator('#success').waitFor({
    state: 'attached'
});
Waits until the element exists in the DOM.

B. Detached
await page.locator('#loader').waitFor({
    state: 'detached'
});
Waits until the loader is removed from the DOM.

C. Visible
await page.locator('#success').waitFor({
    state: 'visible'
});
Waits until the element becomes visible.

D. Hidden
await page.locator('#loader').waitFor({
    state: 'hidden'
});
Waits until the loader becomes hidden or is removed.
*/


const { test, expect } = require('@playwright/test');

test('Verify locator waitFor method', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    const username = page.locator('#username');
    const password = page.locator('#password');
    const loginButton = page.locator('#submit');

    // Wait until username field is visible
    await username.waitFor({
        state: 'visible'
    });
    await username.fill('student');

    await password.fill('Password123');

    await loginButton.click();

    const successMessage = page.locator('.post-title');

    // Wait until success message becomes visible
    await successMessage.waitFor({
        state: 'visible',
        timeout: 5000     //30 seconds (the default locator wait timeout) (if we don't give timeout here)
    });

    await expect(successMessage).toContainText('Logged In Successfully');

    console.log('Login successful');

});
