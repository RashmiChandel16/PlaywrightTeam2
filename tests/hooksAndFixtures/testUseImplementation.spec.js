/*
-test.use() is a Playwright Test method used to configure built-in fixture options for tests.
-test.use() is used to configure fixture options at the file level or describe-block level, allowing us to apply common settings to multiple tests."
-test.use allows us to tell Playwright how we want the browser, context, or page to behave during test execution.
For example:
- Run browser in headed or headless mode.
- Set viewport size.
- Set browser permissions.
- Configure a base URL.
- Set device characteristics.

Syntax
test.use( {viewport: { width: 1280, height: 720 }
});

test	   Playwright Test object
.use()	   Configures fixture options
viewport   Browser viewport setting
width	   Viewport width
height	   Viewport height

In playwright.config.js-->
module.exports = {
    use: {
        baseURL: 'https://example.com',
        viewport: { width: 1280, height: 720 }
    }
};


In Test file-->
test.use({
    viewport: { width: 390, height: 844 }
});
*/


const { test, expect } = require('@playwright/test');

// DESKTOP TESTS
test.describe('Desktop Tests', () => {

    test.use({
        viewport: { width: 1280, height: 720 }
    });

    test('Verify desktop viewport', async ({ page }) => {

        await page.goto('https://www.amazon.in');

        console.log('Desktop:', await page.viewportSize());

        await expect(page).toHaveTitle(/Amazon/);

    });

});

// MOBILE TESTS
test.describe('Mobile Tests', () => {

    test.use({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true
    });

    test('Verify mobile viewport', async ({ page }) => {

        await page.goto('https://www.amazon.in');

        console.log('Mobile:', await page.viewportSize());

        await expect(page).toHaveTitle(/Amazon/);

    });

});
//inside describe and inside test also


