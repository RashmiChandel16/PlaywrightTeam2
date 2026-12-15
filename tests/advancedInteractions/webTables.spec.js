//inside table there is one thead, inside that there is tr, inside that there are multiple th, the count of th is equal to the no of columns
//so now we need to write proper css which will locate all the th elements which are inside the tr tag inside the thead tag

const {test, expect} = require('@playwright/test');

test('webTables handling', async ({page}) => {
     await page.goto('https://testautomationpractice.blogspot.com/');

     //first capture the table
     const table = await page.locator('#productTable');

     //1.total number of columns in the table:
     const columns = await table.locator('thead tr th');
     console.log('No of columns:', await columns.count());
     expect(await columns.count()).toBe(4); //assertion

     //2.total number of rows in the table: total tr tags inside tbody tag
     const rows = await table.locator('tbody tr');
     console.log('total no f rows:', await rows.count());
     expect(await rows.count()).toBe(5);

     //3.how to select particular product from the table
     //first capture all the rows then filter them(in which row product2 is present so based on that value we have to filter the particular row)
     //Then in that particular row we have to go and select the checkbox

     //we use filter() function in playwright to filter the particular row
     const matchedRow = rows.filter({
        has: page.locator('td'),
        hasText: 'Laptop'
     });
     //now we have to check the checkbox of that particular row
     await matchedRow.locator('input').check();


     //4.suppose i want to check the checkboxes for multiple products
     //by using reusable function in js we can achieve it
     await selectProduct(rows, page, 'Smartphone');
     await selectProduct(rows, page, 'Laptop');
     await selectProduct(rows, page, 'Smartwatch');


     //how to work with data of the table
     //Now i want to print the date from the table:
     //how can we read the data from all the pages from the table
     
     //5.want to print all product details using loop
     //how to read data from a particular table:-->
     for(let i=0; i<await rows.count(); i++){
        const row = rows.nth(i); //to capture the particular row, here we use nth(i) function it takes index from 0
        const tds = row.locator('td'); //it will capture all the td inside that particular rows
        for(let j=0; j<await tds.count()-1; j++){
            console.log(await tds.nth(j).textContent());
        }
     }
     //this is how we captured all the data from all the rows of the table


     //6. Now we want to read data of the table for multiple pages
     //same above code we have to repeat for multiple pages(if there is pagination in table)
     //first we need to know how many pages are there in the table:
     const pages = await page.locator('.pagination li a');
     console.log('no of pages in the table',await pages.count());
     //now based on the no of pages we have to repeat the above code; for that we'll use loop
     for(let p=0; p<await pages.count(); p++){
        //by default fist page is clicked so no need to click 1st page
        if(p>0){ //if >0 then only we have to perform click option
           await pages.nth(p).click();
        }
        //now copy paste the same above code, we wrote for reading data from table
        for(let i=0; i<await rows.count(); i++){
           const row = rows.nth(i); //to capture the particular row, here we use nth(i) function it takes index from 0
           const tds = row.locator('td'); //it will capture all the td inside that particular rows
           for(let j=0; j<await tds.count()-1; j++){
                console.log(await tds.nth(j).textContent());
           }
        }

        await page.waitForTimeout(3000);
     }   

    await page.waitForTimeout(5000);

});


async function selectProduct(rows, page, name){

    const matchedRow = rows.filter({
        has: page.locator('td'),
        hasText: name
     });
     //now we have to check the checkbox of that particular row
     await matchedRow.locator('input').check();

}