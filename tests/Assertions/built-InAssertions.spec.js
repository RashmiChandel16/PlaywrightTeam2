/*Playwright provides ready-made assertion methods through its expect library. We don't need to write our own verification logic for common checks.
Built-in assertions are predefined methods provided by Playwright's expect library. They help us validate elements, text, attributes, page titles, URLs, and element states without writing custom verification logic.
Note: Built-in assertions are auto-retrying.
Playwright's web-first assertions, such as toBeVisible() and toHaveText(), automatically retry until the condition passes or the assertion timeout is reached.
For example:
await expect(page.locator('#success')).toBeVisible();
If the success message takes 2 seconds to appear, Playwright keeps checking instead of failing immediately.
This is useful because web applications may take time to load elements.

Important built-in assertions:
Here are some commonly used assertions in automation testing:
A. Visibility assertions
Assertion	    Purpose
toBeVisible()	Checks whether an element is visible
toBeHidden()	Checks whether an element is hidden
Example:
await expect(page.locator('#login')).toBeVisible();

B. Element state assertions
Assertion	    Purpose
toBeEnabled()	Checks whether an element is enabled
toBeDisabled()	Checks whether an element is disabled
toBeChecked()	Checks whether a checkbox/radio is selected
Example:
await expect(page.locator('#submit')).toBeEnabled();

C. Text assertions
Assertion	    Purpose
toHaveText()	Checks exact text or matching text
toContainText()	Checks whether text contains a particular value
Example:
await expect(page.locator('h1')).toHaveText('Welcome');

D. Attribute and value assertions
Assertion	        Purpose
toHaveAttribute()	Checks an element's attribute
toHaveValue()	    Checks an input field's value
toHaveClass()	    Checks an element's CSS class
Example:
await expect(page.locator('#email')).toHaveValue('test@gmail.com');

E. Page assertions
Assertion	    Purpose
toHaveTitle()	Checks the page title
toHaveURL()	    Checks the current URL
Example:
await expect(page).toHaveTitle('Login Page');

*/

const { test, expect } = require('@playwright/test');

test('Login page validation', async ({ page }) => {

    await page.goto('https://example.com');

    //Check page title
    await expect(page).toHaveTitle('Example Domain');

    //Check heading visibility
    await expect(page.locator('h1')).toBeVisible();

    //Check heading text
    await expect(page.locator('h1')).toHaveText('Example Domain');

});

//practical example
