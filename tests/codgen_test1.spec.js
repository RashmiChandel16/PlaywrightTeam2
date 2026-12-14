import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="title"]')).toBeVisible();
  await expect(page.locator('[data-test="primary-header"]')).toContainText('Swag Labs');
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('[data-test="username"]')).toBeEmpty();
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('ww');
  await expect(page.locator('[data-test="password"]')).toHaveValue('ww');
  await expect(page.locator('[data-test="login-container"]')).toMatchAriaSnapshot(`
    - form "Login":
      - textbox "Username"
      - textbox "Password"
      - button "Login"
    `);
});