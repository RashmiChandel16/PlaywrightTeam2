const { test, expect } = require('@playwright/test');

test('Textbox handling', async ({ page }) => {
    await page.goto('https://www.linkedin.com/login/');

    const email = page.getByRole('textbox', { name: 'Email or phone' });

    await expect(email).toBeVisible();
    await expect(email).toBeEnabled();

    await email.fill('rashmi');

    await expect(email).toHaveValue('rashmi');

    await email.fill('rashmi123');
    await expect(email).toHaveValue('rashmi123');

    const value = await email.inputValue();
    console.log(value);

    await email.clear();
    await expect(email).toHaveValue('');
});