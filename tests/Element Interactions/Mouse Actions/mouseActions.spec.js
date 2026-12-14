const { test, expect} = require('@playwright/test');

test('mouse hover and click actions  using playwright', async ({ page }) => {
        await page.goto('https://practice-automation.com/hover/');
        const ele = page.locator('#mouse_over');
        await ele.hover();


        await page.goto('https://practice-automation.com/click-events/');
        const mouseClick = page.locator('button[onclick="cowSound()"]');
        await mouseClick.click({ button: 'right' });


        await page.goto('https://testautomationpractice.blogspot.com/');
        const doubleClick = page.locator('button[ondblclick="myFunction1()"]');
        await doubleClick.dblclick();
    }
)

test('Mouse hover and click option practice example', async({page}) => {
    await page.goto('https://www.bigbasket.com/');
    const title = await page.title();
    console.log(title);
    /*await expect(page).toHaveTitle('Online Grocery Shopping and Online Supermarket in India - bigbasket');

    const shopByCategoryDropdown = page.locator('div.grid')
    .filter({hasText: 'Shop by'})
    .filter({hasText: 'Category'});
    await shopByCategoryDropdown.first().click();

    const fashionOption = page.getByText('Fashion');
    await fashionOption.first().hover();

    const footwearOptions = page.getByText('Footwear');
    await footwearOptions.first().hover();

    const womenFootwearOption = page.getByText("Women's Footwear");
    await womenFootwearOption.first().click();

*/
});