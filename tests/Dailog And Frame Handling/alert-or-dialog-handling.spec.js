//Note: Always register the event listener before performing the action that triggers the event.

const {test, expect} = require('@playwright/test');

test('Popup validations', async({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    //await page.goto('https://www.google.com');
    //await page.goBack();
    //await page.goForward();
    const hiddenElement = page.locator('#displayed-text');
    await expect(hiddenElement).toBeVisible(); //assertion to check the visibility of the element

    await page.locator('#hide-textbox').click();  //now this element will go in hidden mode
    //await expect(hiddenElement).toBeVisible();  //now this assertion will fail
    await expect(hiddenElement).toBeHidden();    //this assertion will pass


    //dialog/alert handling
    //there is one method "on" for the 'page objcet' which will help you to listen for events, so it will emit when that event occured
    //so our listener step will do that
    page.on('dialog', async dialog => {
        //await page.waitForTimeout(10000);
        await dialog.accept();
    });
    
    await page.locator('#alertbtn').click();
});

//An alert or dialog is a pop-up message displayed by the browser when a user performs a particular action.
//Playwright provides dialog-handling methods to automate these actions.
/*Types of JavaScript Dialogs:
1. Alert
Displays a message with only an OK button.
Example: Login successful!
2. Confirm
Displays a message with OK and Cancel buttons.
Example: Are you sure?
3. Prompt
Displays a message with a text input, OK and Cancel buttons.
Example: Enter your name

Important Playwright methods:
Method	                Purpose
page.on('dialog')	    Listen for a dialog
dialog.accept()	        Click OK
dialog.dismiss()	    Click Cancel
dialog.message()	    Get dialog message
dialog.type()	        Get dialog type
dialog.defaultValue()	Get default prompt value
*/

test('Alert with OK', async({ page }) => {
 
    await page.goto('https://testautomationpractice.blogspot.com/')
 
    //dialog window handler
    page.on('dialog',async dialog=>{     
    expect(dialog.type()).toContain('alert');     //dialog.type(), dialog.message() and dialog.defaultValue() are synchronous methods thats why we didn't use await
    expect(dialog.message()).toContain('I am an alert box!'); //expect().toContain() is Normal synchronous assertion
    await dialog.accept();
 
    })
    await page.click('#alertBtn');
});
 
test('confirmation dialog  box with ok and cancel ', async ({ page }) => {
 
    await page.goto('https://testautomationpractice.blogspot.com/')
 
    //dialog window handler
    page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('confirm');
    expect(dialog.message()).toContain('Press a button!');
    await dialog.accept(); //close by using OK button
    //await dialog.dismiss(); //close by using cancel
 
    })
    await page.click("[onclick='myFunctionConfirm()']");
    await expect(page.locator('#demo')).toHaveText('You pressed OK!')
    await page.waitForTimeout(5000);
});
 
test('Prompt dialog ', async ({ page }) => {
 
    await page.goto('https://testautomationpractice.blogspot.com/')
 
    //dialog window handler
    page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('prompt');
    expect(dialog.message()).toContain('Please enter your name:');
    expect(dialog.defaultValue()).toContain('Harry Potter');
    await dialog.accept('Rashmi');
    //await dialog.dismiss(); //close by using cancel
 
    })
    await page.click("[onclick='myFunctionPrompt()']");
    await expect(page.locator('#demo')).toHaveText('Hello Rashmi! How are you today?'); //expect().toHaveText()	Auto-retrying assertion thats why await is used
    await page.waitForTimeout(5000);
});

//check window handler placement
//page.waitForEvent