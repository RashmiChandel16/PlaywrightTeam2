//when you have a dropdown having the select tag
//A static dropdown is generally an HTML <select> element containing predefined <option> elements.
const {test, expect} = require('@playwright/test');

test('static dropdown handling', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName = page.locator('#username');
    const pwd = page.locator('#password');
    const signIn = page.locator('#signInBtn');

    await userName.fill('rahulshettyacademy');
    await pwd.fill('Learning@830$3mK2');

    //static dropdown: where options are already there, dropdown element found in select tag and inside it option tags are with value attributes
    const dropdown = page.locator('select.form-control');
    await dropdown.selectOption('teach');

    //for radio buttom
    await page.locator('#usertype').last().check();  
    await expect(page.locator('#usertype').last()).toBeChecked(); //toBeChecked() method is used to check whether this element(radio buttoon/checkbox) is checked or not
    console.log(await page.locator('#usertype').last().isChecked()); //true //isChecked() method gives true/false
    expect(await page.locator('#usertype').last().isChecked()).toBeTruthy();//there is not methdo to check if the option is unchecked, but we can check this using toBeFalsy() and toBeTruthy() methods
    //or await expect(page.locator('#usertype').last()).toBeChecked(); //toBeChecked() method is used to check whether this element(radio buttoon/checkbox) is checked or not
    await page.locator('#okayBtn').click();

    //for checkbox
    await page.locator('#terms').check();
    await expect(page.locator('#terms')).toBeChecked();
    console.log(await page.locator('#terms').isChecked()); //true
    //await page.locator('#terms').uncheck();
    //console.log(await page.locator('#terms').isChecked()); //false

    //expect(await page.locator('#terms').isChecked()).toBeFalsy(); //there is not method to check if the option is unchecked(like isUnchecked), but we can check this using toBeFalsy()method
    //or await expect(page.locator('#terms')).not.toBeChecked();  //if we want to write await first

    await signIn.click();

    //assertion to check the attribute value
    //suppose i want to check the link is blinking or not for that develepoers add blinkingText class to that element
    //toHaveAttribute('attribute', 'value');
    const blinkingLink = page.locator("a[href*='documents-request']");
    await expect(blinkingLink).toHaveAttribute('class', 'blinkingText');
    //await page.pause() //your execution will pause before closing your test so that you can see the result

} );


/*
const { test, expect } = require('@playwright/test');

test('Static dropdown in playwright', async ({ page }) => {
        await page.goto('https://practice.expandtesting.com/dropdown');
        await expect(page).toHaveTitle('Dropdown menus page for Automation Testing Practice');

        const dropdown = page.locator('#dropdown');

        //There are three ways to select an option from a native dropdown
        
        //1. select by visible text(label)
        await dropdown.selectOption({ label: "Option 1" });
        await expect(dropdown).toHaveValue('1');  //toHaveValue() assertion checks the actual value attribute not the visible text
        
        //2. select by value(value attribute)
        await dropdown.selectOption({ value: "1" });
        await expect(dropdown).toHaveValue('1');
        
        //3. select by index(index starts from 0) (select option using its position in the dropdown)
        await dropdown.selectOption({ index: 2 });
        await expect(dropdown).toHaveValue('2');
    }
)

test('Count and print the available options', async ({ page }) => {
        await page.goto('https://practice.expandtesting.com/dropdown');
        await expect(page).toHaveTitle('Dropdown menus page for Automation Testing Practice');

        const dropdown = page.locator('#dropdown');
        const allOptions = dropdown.locator('option'); //allOptions: stores the locator matching all these elements (finds all child elements having the tag option)
        
        await expect(allOptions).toHaveCount(3); //toHaveCount(3) assertion checks whether the locator matches exactly 3 elements

        console.log(await allOptions.allTextContents()); //allTextContents gets the text of all matching option elements
        //in the above line await waits for the operation to complete bcz allTextContents returns a Promise
        await expect(dropdown.locator('option')).toHaveText(['Please select an option', 'Option 1', 'Option 2']);
        //toHaveText([...]) checks the text of each matched element against the corresponding expected text

        const lastOption = allOptions.last();
        await expect(lastOption).toHaveText('Option 2');
    }
)
*/