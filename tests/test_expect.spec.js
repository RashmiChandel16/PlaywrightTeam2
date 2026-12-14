import {test, expect, chromium} from '@playwright/test';
//test.use()
test('first playwright test with assertion', async ({page}) =>
{
    await page.goto('https://google.com');
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});
//see 2types