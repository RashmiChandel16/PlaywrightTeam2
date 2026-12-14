const { test, expect } = require('@playwright/test');
 
test('Locator methods in playwright', async ({ page }) => {
 
        await page.goto('https://www.bewakoof.com/');
        await expect(page).toHaveTitle('Online Fashion Shopping for Men, Women, Accessories - Bewakoof.com')
 
        const searchbox = page.locator('.header_search_field_input__R0r_M');
 
        await searchbox.fill('tops');
        await searchbox.clear();
        await searchbox.fill('pants');
        await searchbox.press('Enter');
 
        await page.locator('.header_left_menu_list__xggfD li:nth-of-type(2)').hover();
 
        const loginLink = page.locator('a[data-testid="login-link"]');
        console.log(await loginLink.textContent());
    }
)

/*
fill() vs type()
Fills the complete text at once.	Types text character by character.
Clears existing text before entering new text.	Types into the existing field at the current cursor position.
Best for normal form filling.	Useful when you specifically need typing behavior.

const searchbox = page.locator('.header_search_field_input__R0r_M');
await searchbox.fill('tops');

Using type()
await searchbox.clear();
await searchbox.type('pants');

press() vs pressSequentially()
Note: press() is for keyboard actions; pressSequentially() is for entering text through sequential key events.
Presses a keyboard key or key combination.	Types a string one character at a time.
Used for Enter, Escape, Tab, Ctrl+A, etc.	Used when you need character-by-character input.

await searchbox.fill('pants');
await searchbox.press('Enter');

pressSequentially()
await searchbox.clear();
await searchbox.pressSequentially('shirts');

isVisible()
Checks whether an element is visible on the webpage.
const loginLink = page.locator('a[data-testid="login-link"]');
console.log(await loginLink.isVisible());

textContent()
Gets the text content of an element.
//const loginLink = page.locator('a[data-testid="login-link"]');
console.log(await loginLink.textContent());

isEnabled()
Checks whether an element is enabled or disabled.
console.log(await loginLink.isEnabled());  //true

*/
