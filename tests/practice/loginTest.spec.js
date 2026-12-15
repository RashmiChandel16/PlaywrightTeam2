const {test, expect} = require('@playwright/test');

test('check login', async ({page}) => {
  
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    await page.getByRole('button', { name: 'Login'}).click();

    await page.waitForTimeout(5000);

});