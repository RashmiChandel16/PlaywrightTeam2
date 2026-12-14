/*
In Playwright, there are 4 important timeout categories that you should understand from an SDET point of view.
1. Test Timeout
Meaning: Maximum time allowed for the entire test to complete.
- Default: 30 seconds
- If the test does not finish within the given time, Playwright fails the test.
Example:
test('Login test', async ({ page }) => {

    test.setTimeout(60000);

    await page.goto('https://example.com');

});


You can configure it globally in playwright.config.js:
module.exports = {
    timeout: 60000
};


2. Expect Timeout
Meaning: Maximum time an assertion waits for the expected condition to become true.
- Default: 5 seconds
- Playwright automatically retries web-first assertions until they pass or time out.
Example:
await expect(page.locator('#success'))
    .toBeVisible({ timeout: 10000 });

Here, Playwright waits up to 10 seconds for the element to become visible.

Global configuration:
module.exports = {
    expect: {
        timeout: 10000
    }
};


3. Action Timeout
Meaning: Maximum time allowed for an action such as click(), fill(), or check() to complete.
- Default: 0 ms (no separate action timeout).
- The overall test timeout can still limit the operation.
Example:
await page.locator('#login').click({
    timeout: 10000
});

Playwright gets up to 10 seconds to perform the click, including waiting for actionability.

Global configuration:
use: {
    actionTimeout: 10000
}


4. Navigation Timeout
Meaning: Maximum time allowed for navigation operations such as page.goto() to complete.
- Default: 0 ms (no separate navigation timeout).
- The overall test timeout can still limit the operation.
Example:
await page.goto('https://example.com', {
    timeout: 30000
});

Here, Playwright gets up to 30 seconds for navigation.

Global configuration:
use: {
    navigationTimeout: 30000
}

Note:
Timeout type	   Default	  Controls
Test Timeout	   30 sec	  Entire test
Expect Timeout	   5 sec	  Assertions
Action Timeout	   0 ms	      Actions
Navigation Timeout 0 ms	      Navigation
*/