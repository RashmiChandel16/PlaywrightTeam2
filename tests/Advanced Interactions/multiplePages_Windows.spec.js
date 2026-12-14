//we can achieve this by using browser context.
//we can create this browser context by using browser, and then browser context contains multiple pages.
//we can create our own page by using browser context
//create browser> create browser context> inside it there are multiple pages.

const {test, expect, chromium} = require('@playwright/test'); //this time we have imported chromium browser here, bcz we are going to create our own page, we are not going to use existing page fixture

test('Independent pages/windows', async () => {
     
    //let us try to create our own page
    //1st step, we need to create/launch a browser->for this we are going to use the above chromium module
    const browser = await chromium.launch(); //here we have created a new browser instance
    //2nd step, now inside the browser, we have to create browser context
    const context = await browser.newContext();
    //3rd step, now using this context, we will create 2 different pages
    const page1 = await context.newPage(); //this is how we created our own page by using browser & context
    const page2 = await context.newPage();

    //how many pages exit in this particular context
    const allPages = await context.pages();
    console.log('No of pages/windows:', allPages.length);

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM'); //title is inside head>title

    await page2.goto('https://orangehrm.com/');
    await expect(page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');

    //await page1.waitForTimeout(5000);

});

test.only('Handling multiple pages/windows', async() => {

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM');

    //now we want to click on the link on page1(it will trigger an event) which opens in another tab.
    //so before clicking on the link, we need to trigger an event
    //for that 1st we need to take the same context whatever we have created, in the context, we need to call one method waitForEvent(), and which event-> the 'page' event, that we will provide inside ()
    //this is basically a promise, means we have to wait till another page is open
    const pagePromise = context.waitForEvent('page'); //It waits for a new page event to happen.
                                                      //when i click on the link this event will trigger
    //Remember Rule: First listen → Then perform action → Then capture the event.

    //now we need to click on the link
    await page1.locator("//a[text() = 'OrangeHRM, Inc']").click(); 
    //when you click the link, it will open new page/window(line 46 will create new page), that we will store in new variable
    const newPage = await pagePromise; //that particular pagePromise, we are going to store in newPage 
    await newPage.waitForLoadState(); //check the argument to pass??//wait for the new page to reach its load state before proceeding(is useful when you want to interact with elements that depend on the page loading.)
    await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');
    
    await newPage.locator('.nav-item.nav-item-btn.web-menu:not(.btn-contact)').click();

    await page1.bringToFront();
    //await page1.waitForTimeout(5000);

    await newPage.bringToFront();
    //await newPage.waitForTimeout(5000);



    //await expect(page1).toHaveTitle('OrangeHRM');
    //perform some actions on both pages then assert??
    //using switch??
    //await page1.waitForTimeout(5000);
    //await newPage.waitForTimeout(5000);
    //await browser.close();

});













/*const { test, expect } = require('@playwright/test');

test('Handle multiple pages', async ({ page, context }) => {

    // Step 1: Open original website
    await page.goto('https://www.orangehrm.com/');

    // Step 2: Listen for a new page
    const pagePromise = context.waitForEvent('page');

    // Step 3: Click the link that opens a new tab
    await page.locator("//a[text()='OrangeHRM, Inc']").click();

    // Step 4: Capture the newly opened page
    const newPage = await pagePromise;

    // Step 5: Verify the new page title
    await expect(newPage).toHaveTitle(/OrangeHRM/);

    // Step 6: Perform actions on the new page
    console.log(await newPage.title());

    // Step 7: Perform actions on original page
    console.log(await page.title());
});*/