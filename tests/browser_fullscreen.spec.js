import { test } from '@playwright/test';

test('Browser fullscreen', async ({ page }) => {

    await page.goto('https://www.flipkart.com/');

    await page.keyboard.press('F11');

});