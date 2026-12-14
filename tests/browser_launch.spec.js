/*
import { test, chromium } from '@playwright/test';

test('test on specific browser', async () => {
  const browser = await chromium.launch({
    headless: false
  });

  const page = await browser.newPage();

  await page.goto('https://google.com');

  await browser.close();
});
*/


//test.use() is used in Playwright Test to configure fixtures and browser-related options.  

import { test, expect } from '@playwright/test';

test.use({
  browserName: 'chromium',
  headless: false
});

test('Open Google in Chromium', async ({ page }) => {
  await page.goto('https://google.com');

  await expect(page).toHaveTitle(/Google/);
});