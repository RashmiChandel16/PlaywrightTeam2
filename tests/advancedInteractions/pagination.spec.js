//all the data is available in the form of pages
const {test, expect} = require('@playwright/test');

test('Pagination Web Table', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    
    const table = await page.locator('#productTable');
    const rows = await table.locator('tbody tr');
    const pages = await page.locator('.pagination li a');
    console.log('no of pages in the table',await pages.count());

    for(let p=0; p<await pages.count(); p++){
        //by default fist page is clicked so no need to click 1st page
        if(p>0){ //if >0 then only we have to perform click option
           await pages.nth(p).click();
        }
        
        for(let i=0; i<await rows.count(); i++){
           const row = rows.nth(i); //to capture the particular row, here we use nth(i) function it takes index from 0
           const tds = row.locator('td'); //it will capture all the td inside that particular rows
           for(let j=0; j<await tds.count()-1; j++){    //-1 to avoid last colun of the table bcz it is checkbox
                console.log(await tds.nth(j).textContent());
           }
        }
    }


//1st check assertion for clicked page 
    await pages.nth(p).click();
    // Verify selected page
    await expect(pages.nth(p)).toHaveClass('active');   

/*2nd is elected and data is changed    
const previousData = await rows.first().innerText();

        // Click next page
        await pages.nth(p).click();

        // Verify data is updated
        await expect(rows.first()).not.toHaveText(previousData);

        console.log('Data updated successfully');
    }

    // Read table data
    for (let i = 0; i < await rows.count(); i++) {
        const row = rows.nth(i);
        const tds = row.locator('td');

        for (let j = 0; j < await tds.count() - 1; j++) {
            console.log(await tds.nth(j).textContent());
        }
    }
}*/
});