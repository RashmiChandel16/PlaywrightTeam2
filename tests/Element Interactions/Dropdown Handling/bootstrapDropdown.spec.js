//A Bootstrap Dropdown is a dropdown component created using the Bootstrap front-end framework.
//In simple words, it is a button or clickable element that displays a list of options when you click it.
//Bootstrap Multi-Select Dropdown: It is a dropdown component built using Bootstrap or a Bootstrap-based library that allows users to select multiple options.
//Unlike a normal HTML multi-select dropdown, Bootstrap-based dropdowns may use checkboxes, buttons or custom elements.
/*HTML Multi-select	        Bootstrap Multi-select
Uses <select multiple>	    Often uses custom UI
Uses selectOption()	        Usually uses click() and check()
Native browser dropdown	    Custom styled dropdown
Supports toHaveValues()	    Depends on underlying HTML structure 
Options use option tags	    Options may use li, a, or button tags*/
//Bootstrap itself provides dropdown styling and behavior, but multi-select functionality often comes from an additional plugin or custom implementation.

const {test, expect} = require('@playwright/test');

test('Bootstrap dropdown handling', async ({page}) => {
     await page.goto('https://www.playwrightautomation.com/practice.html');
     await expect(page).toHaveTitle('Practice Playground · Playwright Automation Practice');

     const dropdown = page.locator('#bd-job-title');
     await expect(dropdown).toBeVisible();
     await expect(dropdown).toBeEnabled();

     await dropdown.click();

     //await page.waitForTimeout(15000);

     const dropdownOptions = page.locator('#bd-job-title-menu>li');
     for (let i = 0; i < 10; i++) {
             await expect(dropdownOptions.nth(i)).toBeVisible();
         }
     
         const totalOptions = await dropdownOptions.count();
         expect(totalOptions).toBe(10);
     
         for (let i = 0; i < await dropdownOptions.count(); i++) {
             const option = dropdownOptions.nth(i);
     
             const text = await option.innerText();
     
             if (text.trim() === 'Automation Tester') {
                 await option.click();
                 break;
             }
         }
     
         const selectedValue = page.locator('span.bd-select-text');
         await expect(selectedValue).toBeVisible();
         await expect(selectedValue).toHaveText('Automation Tester');
     })
     
     test('approach2', async ({ page }) => {
     
         await page.goto('https://www.playwrightautomation.com/practice.html');
     
         await expect(page).toHaveTitle('Practice Playground · Playwright Automation Practice');
     
         const dropdown = page.locator('#bd-job-title');
     
         await expect(dropdown).toBeVisible();
         await expect(dropdown).toBeEnabled();
     
         await dropdown.click();
     
         const dropdownOptions = page.locator('#bd-job-title-menu > li');
     
         await expect(dropdownOptions).toHaveCount(10);
     
         for (let i = 0; i < 10; i++) {
             await expect(dropdownOptions.nth(i)).toBeVisible();
         }
     
         const automationTester = dropdownOptions.filter({ hasText: /^Automation Tester$/ });
     
         await expect(automationTester).toHaveCount(1);
         await automationTester.click();
     
         const selectedValue = page.locator('span.bd-select-text');
     
         await expect(selectedValue).toBeVisible();
         await expect(selectedValue).toHaveText('Automation Tester');


});



// try selecting options by creating a function:-

// Reusable function
async function selectDropdownOption(page, optionName) {
    const dropdown = page.locator('#bd-job-title');
    
    // Open dropdown
    await dropdown.click();

    const dropdownOptions = page.locator('#bd-job-title-menu > li');

    // Find the option by its exact text
    const option = dropdownOptions.filter({
        hasText: new RegExp(`^${optionName}$`)
    });

    // Verify that the option exists
    await expect(option).toHaveCount(1);

    // Select the option
    await option.click();

    // Verify selected value
    const selectedValue = page.locator('span.bd-select-text');
    await expect(selectedValue).toHaveText(optionName);
}

test('Select dropdown option using function', async ({ page }) => {
    await page.goto('https://www.playwrightautomation.com/practice.html');

    await expect(page).toHaveTitle('Practice Playground · Playwright Automation Practice');

    const dropdown = page.locator('#bd-job-title');

    await expect(dropdown).toBeVisible();
    await expect(dropdown).toBeEnabled();

    // Call the function
    await selectDropdownOption(page, 'Automation Tester');

    await page.waitForTimeout(10000);
});
