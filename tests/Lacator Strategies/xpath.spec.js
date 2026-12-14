const { test, expect } = require('@playwright/test');
 
test('xpath in playwright', async ({ page }) => {
 
        await page.goto('https://fudk.in/');
 
        await expect(page).toHaveTitle('Foodk');
        const pageTitle = page.locator('//html/head/title');
 
        await page.locator('//input[@data-testid="hero-location-input"]/..').click();
        await page.locator('xpath=//input[@placeholder="Enter your delivery location"]').fill('Kanpur');
 
        const findFoodButton = await page.locator('xpath=//a[contains(@data-testid,"find-food-btn")]');
        await expect(findFoodButton).toBeEnabled();
        await findFoodButton.click();
 
        await page.locator('(//a[text()="Restaurants"])[1]').click(); //partial in contains //exact in text()
 
        await page.locator('//*[@type="text"]').fill('jyoti');
        const newOpt = page.locator('//*[@data-testid="restaurants-filter-new" or text()="New"]');
 
    }
)
 
test.only('xpath axes practise', async ({ page }) => {
        await page.goto('https://www.bewakoof.com/');
 
        const allAncestorDiv = page.locator("(//span[text()='Offers'])[1]/ancestor::div");
        console.log(await allAncestorDiv.allTextContents());
 
        const searchBar = page.locator('//form[contains(@class,"header_search_containe")]/child::li/input');
        await searchBar.fill('tops');
 
        const leftHeaderItems = page.locator('//div[@class="header_header_left_container__Qzy8S"]/a/following-sibling::nav');
    }
)
//child parent ancestor(parent's parent) sibling(following preceding): done


/*XPath is a query language used to navigate through HTML elements
and identify elements on a webpage.

1. Basic XPath Syntax
//tagname

Examples:
//input
//button
//div
//a

Meaning: Select all elements with the given tag name.

2. XPath using ID
Syntax:
//tagname[@id='idValue']
Website: https://www.amazon.com/
Element: Search bar
XPath:
//input[@id='twotabsearchtextbox']

You can also use:
//*[@id='twotabsearchtextbox']
Meaning: * represents any HTML element.

3. XPath using Class
Syntax:
//tagname[@class='classValue']
Element: Amazon logo (example)
XPath:
//a[@class='nav-logo-link nav-progressive-attribute']

Important: If an element has multiple classes, the class attribute contains all of them.

For matching a class even when there are other classes:
//a[contains(@class,'nav-logo-link')]

4. XPath using Tag + Attribute
Syntax:
//tagname[@attribute='value']

Examples:
//input[@type='text']
//button[@type='submit']
//a[@href='/gp/cart/view.html']

Meaning: Find an element using its tag name and attribute.

5. XPath using Text
Syntax:
//tagname[text()='textValue']

Example:
//a[text()='Best Sellers']

Meaning: Find an element whose direct text matches the given text.

6. XPath using Contains()
Syntax:
//tagname[contains(@attribute,'value')]

Examples:
//input[contains(@id,'search')]
//a[contains(text(),'Best Sellers')]
//button[contains(@class,'submit')]

Meaning: Find elements where the attribute or text contains the given value.

7. XPath using Starts-With()
Syntax:
//tagname[starts-with(@attribute,'value')]

Example:
//input[starts-with(@id,'twotab')]

Meaning: Find elements whose attribute value starts with the given text.

8. XPath using AND / OR

AND: Both conditions must be true.
//input[@type='text' and @id='twotabsearchtextbox']

OR: Either condition can be true.
//input[@type='text' or @type='search']

9. XPath using Indexing
Syntax:
(//tagname)[index]

Examples:
(//input)[1]     // First input
(//input)[2]     // Second input
(//button)[last()] // Last button

Important: XPath indexing starts from 1, not 0.

10. XPath using NOT
Syntax:
//tagname[not(@attribute='value')]

Example:
//input[not(@readonly)]

Meaning: Find input elements that do not have the readonly attribute.

11. XPath using Parent and Child
//div/child::input
Or simply:
//div/input

Meaning: Find input elements that are direct children of a div.

Parent example:
//input/parent::div

Meaning: Find the parent div of an input element.

12. XPath using Axes

//input/ancestor::form
//div/descendant::button
//label/following-sibling::input
//input/preceding-sibling::label

Meaning:
ancestor → Finds parent, grandparent, etc.
descendant → Finds children, grandchildren, etc.
following-sibling → Finds following siblings.
preceding-sibling → Finds preceding siblings.
*/