import { test } from '@playwright/test';
// const { test } = require('@playwright/test'); // CommonJS syntax

test('Browser context playwright test', async ({ browser }) => 
{
const context = await browser.newContext();
const page = await context.newPage();

await page.goto('https://google.com');
});

test('Page playwright test', async ({ page }) => 
{
await page.goto('https://flipkart.com');
});