//theory ??? check in playwrigh dev
/*Test stability means your automation test should produce the same correct result every time it runs, provided the application behaves correctly.

1. Avoid hard-coded waits (waitForTimeout)
Avoid
await page.waitForTimeout(5000);
await page.locator('#login-button').click();

Recommended
await page.locator('#login-button').click();
await expect(page.locator('#success-message')).toBeVisible();
Playwright automatically retries the assertion until it passes or times out.

2. Use reliable locators Avoid fragile selectors.
Avoid
await page.locator('div:nth-child(3) > button').click();
This selector depends on the HTML structure. If the developer changes the structure, your test may fail.
Recommended
await page.getByRole('button', { name: 'Login' }).click();

3. Use Web-first assertions
Avoid checking an element's state only once.
Avoid
const isVisible = await page.locator('#success').isVisible();
console.log(isVisible);

4. Make tests independent
Suppose you have three tests:
- Test 1: Login
- Test 2: Add product to cart
- Test 3: Checkout
Avoid
Test 2 should not depend on Test 1 having run successfully before it.
//idempotent test reusability pom???? chec

5. Use proper waits
Choose the appropriate wait depending on what you want to verify.
Example:
await page.getByRole('button', { name: 'Login' }).click();
await page.waitForURL(/inventory.html/);
await expect(page.locator('.inventory_list')).toBeVisible();


6. Use browser context isolation
Remember our earlier topic: Browser Context.
Each Playwright test normally gets its own isolated browser context through the built-in page fixture.


7. Use appropriate timeouts
Avoid setting unnecessarily large timeouts everywhere.
Example:
await expect(page.locator('#success')).toBeVisible({
    timeout: 10000
});

8. Use Page Object Model (POM)
Don't repeat the same locator and login steps in every test.
Instead, create a separate page class.
*/