const {test, expect} = require('@playwright/test');
//import { test, expect } from '@playwright/test' ;

test('playwright_Builtin locators', async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 
        //getByAltText      //usually for images, logos, by its alt attribute
        const logo = await page.getByAltText('company-branding');
        await expect(logo).toBeVisible();
 
        //getByPlaceholder   //usually for input fields, by its placeholder attribute
        const uName = await page.getByPlaceholder('Username');
        const pwd = await page.getByPlaceholder('Password');
        await uName.fill('Admin');
        await pwd.fill('admin123');
 
        //getByRole    //input box, button, links, select box.... some actionable elements
        const login = await page.getByRole('button', { type: "submit" });  //can use any attribute like name or type or....
        await login.click();
 
        //getByText    //By using the text content we can locate the element
        //any element which have inner text, we can use this method to locate that element
        //await expect(await page.getByText('Do To')).toBeVisible();  //the actual inner text keep changing that's why we can capture the text using textContent then can apply assertion on that
        //the actual inner text keep changing that's why we can capture the text using textContent then can apply assertion on that
        const alternate = await page.locator('.oxd-userdropdown-name').textContent();
        await expect(await page.getByText(alternate)).toBeVisible();
 
        //getByLabel  //By using the text inside label tag
        //getByTestId  //for the elements button, link,.... which have data-testid attribute

        //getByTitle   //by using title attribute
        //const pageTitle = page.getByTitle('OrangeHRM');

        const pageTitle = await page.title();
        await expect(page).toHaveTitle(pageTitle)
    }
)

//Note: toHaveValue('') we use it with input box element and for span and div, we use toHaveText('')

//check on any demo site