/*
In Playwright, when we talk about different states, we generally mean the state of a web element at a particular moment.
1. Visible state
An element is visible when it is displayed on the webpage.
Example: await expect(page.locator('#login')).toBeVisible();
This checks whether the Login button is visible.
2. Hidden state
An element is hidden when it is not displayed to the user.
Example: await expect(page.locator('#success')).toBeHidden();
This checks whether the success message is hidden.
An element can be hidden because of CSS, such as display: none, or because it is not rendered.
3. Enabled state
An element is enabled when the user can interact with it.
Example: await expect(page.locator('#submit')).toBeEnabled();
For example, the Submit button is enabled and can be clicked.
4. Disabled state
An element is disabled when the user cannot interact with it normally.
Example:await expect(page.locator('#submit')).toBeDisabled();
For example, a Submit button may remain disabled until the user fills all required fields.
5. Checked state
This state is generally used for checkboxes and radio buttons.
Example: await expect(page.locator('#terms')).toBeChecked();
It verifies whether the Terms and Conditions checkbox is selected.
6. Unchecked state
It verifies that a checkbox or radio button is not selected.
Example: await expect(page.locator('#terms')).not.toBeChecked();
7. Editable state
An element is editable when the user can enter or modify its value.
Example: await expect(page.locator('#username')).toBeEditable();
8. Read-only state
An input is read-only when the user can see its value but cannot modify it.
Example: await expect(page.locator('#email')).toHaveAttribute('readonly', '');
This verifies the readonly HTML attribute.
*/

/*Eg: Imagine a login form where:
- Username field is visible and editable.
- Password field is visible and editable.
- Login button is initially disabled.
- After entering valid details, Login button becomes enabled.
*/


const { test, expect } = require('@playwright/test');

test('Verify different element states', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');

    // Create locators
    const firstName = page.locator('#firstName');
    const lastName = page.locator('#lastName');
    const maleRadio = page.locator('#gender-radio-1');
    const sportsCheckbox = page.locator('#hobbies-checkbox-1');

    // 1. Check visibility
    await expect(firstName).toBeVisible();

    // 2. Check editability
    await expect(firstName).toBeEditable();

    // 3. Check radio button is initially unchecked
    await expect(maleRadio).not.toBeChecked();

    // 4. Fill first name
    await firstName.fill('John');

    // 5. Fill last name
    await lastName.fill('Smith');

    // 6. Select radio button
    await page.locator('label[for="gender-radio-1"]').click();

    // 7. Verify radio button is checked
    await expect(maleRadio).toBeChecked();

    // 8. Select checkbox
    await page.locator('label[for="hobbies-checkbox-1"]').click();

    // 9. Verify checkbox is checked
    await expect(sportsCheckbox).toBeChecked();

    console.log('All element state validations passed');

});
