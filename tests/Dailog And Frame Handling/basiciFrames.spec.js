/*An iframe stands for Inline Frame.
A Page can have one or more Frame objects attached to it.
It is an HTML element that allows one webpage to be displayed inside another webpage.
-->The iframe acts like a separate window inside the parent page.

Locate element inside frame:
const username = await page.frameLocator('.frame-class').getByLabel('User Name');
await username.fill('John');*/

// Get frame using the frame's name attribute
//const frame = page.frame('frame-login');

// Get frame using frame's URL
//const frame = page.frame({ url: // });

// Interact with the frame
//await frame.fill('#username-input', 'John');


const {test, expect} = require('@playwright/test');

test('iframes handling', async ({page}) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

});