import { test, expect } from '@playwright/test';

//locator : {
//   searchbox : 'input[name="q"]:not([readonly])'
//}

test('Search product on Flipkart', async ({ page }) => {

    await page.goto('https://www.flipkart.com/');

    await page.getByRole('button', { name: '✕' }).click();

    const searchBox = page.locator('input[name="q"]:not([readonly])');
    //await page.locator(locator.searchbox);
    
    await expect(searchBox).toBeVisible();
    
    await searchBox.fill('iPhone 16');
    
    await searchBox.press('Enter');

    await expect(page).toHaveURL(/search/);

});


test('Practice CSS locators on Amazon', async ({ page }) => {
        await page.goto('https://www.amazon.in/');
 
        const searchBox = page.locator('input#twotabsearchtextbox');
        await expect(searchBox).toBeVisible();
 
        await searchBox.fill('laptop');
        await page.locator('#nav-search-submit-button').click();
 
        const products = page.locator('.s-product-image-container');
        console.log('Product count:', await products.count());
 
        const titles = page.locator('div[data-cy*="title"]');
        console.log(await titles.allTextContents());
 
        const prices = page.locator('span.a-price:nth-of-type(2)');
        console.log(await prices.allTextContents());
       
    });



    