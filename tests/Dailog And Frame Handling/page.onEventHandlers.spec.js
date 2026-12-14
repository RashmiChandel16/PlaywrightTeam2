//page.on() means: Listen for an event happening on the browser page and execute some code when that event occurs.
/*Think of it like a notification system.
For example:
- If a JavaScript alert appears → handle the alert.
- If the page console prints an error → capture that error.
- If a page crashes → detect the crash.
- If a new page opens → listen for that event.
syntax: 
page.on('eventName', (eventData) => {
    // Code to execute when event occurs
});

page	     Current browser tab
.on()	     Register an event listener
'eventName'	 Which event you want to listen for
eventData	 Information received from that event
=>	         Callback function that runs when the event occurs

Common page.on() events
Event	    Purpose
'dialog'	Listen for alert, confirm, and prompt
'console'	Listen to browser console messages
'pageerror'	Listen for uncaught JavaScript errors
'request'	Listen when a network request is made
'response'	Listen when a network response is received
'close'	    Listen when the page closes
'crash'	    Listen when the page crashes
*/
const { test, expect } = require('@playwright/test');

test('Monitor browser events on shopping website', async ({ page }) => {

    // 1. Listen for browser console messages
    page.on('console', (message) => {
        console.log('Console:', message.type(), message.text());
    });

    // 2. Listen for JavaScript errors
    page.on('pageerror', (error) => {
        console.log('JavaScript Error:', error.message);
    });

    // 3. Listen for network requests
    page.on('request', (request) => {
        console.log('Request:', request.method(), request.url());
    });

    // 4. Listen for network responses
    page.on('response', (response) => {
        console.log('Response:', response.status(), response.url());
    });

    // 5. Listen for failed network requests
    page.on('requestfailed', (request) => {
        console.log('Request Failed:', request.url());
    });

    // 6. Listen for JavaScript alerts, confirm and prompt
    page.on('dialog', async (dialog) => {
        console.log('Dialog type:', dialog.type());
        console.log('Dialog message:', dialog.message());
        await dialog.accept();
    });

    // 7. Listen when a new tab or popup opens
    page.on('popup', async (popup) => {
        console.log('New popup opened:', popup.url());

        popup.on('close', () => {
            console.log('Popup closed');
        });
    });

    // 8. Listen when the current page closes
    page.on('close', () => {
        console.log('Main page closed');
    });

    // 9. Listen if the page crashes
    page.on('crash', () => {
        console.log('Page crashed!');
    });

    // Start shopping website
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    // Add product to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Open shopping cart
    await page.locator('.shopping_cart_link').click();

    // Verify product is added
    await expect(
        page.locator('.inventory_item_name')
    ).toHaveText('Sauce Labs Backpack');

});