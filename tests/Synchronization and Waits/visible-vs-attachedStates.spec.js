/*an element can be attached to the DOM but still not be visible on the webpage.
-An element is attached when it exists in the webpage's DOM
await expect(page.locator('#username')).toBeAttached();
This checks whether the username element exists in the DOM.

-An element is visible when it is rendered and displayed on the webpage.
await expect(page.locator('#username')).toBeVisible();
This checks whether the username field is actually visible to the user.
*/
/*
Imagine a login page with two elements:
Login page
    Username
    Password
Visible and attached
Hidden-> success message: This element exists in the DOM but is hidden using CSS.
Attached but not visible
For example, the HTML could look like this:
<input id="username" type="text">
<p id="success" style="display: none;">
    Login successful
</p>
Here:
- #username is attached and visible.
- #success is attached but hidden.
*/

const { test, expect } = require('@playwright/test');

test('Verify visible and attached states', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    const username = page.locator('#username');
    const password = page.locator('#password');

    // Check whether username exists in DOM
    await expect(username).toBeAttached();

    // Check whether username is visible
    await expect(username).toBeVisible();

    // Check whether password exists in DOM
    await expect(password).toBeAttached();

    // Check whether password is visible
    await expect(password).toBeVisible();

});