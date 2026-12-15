//dynamic web table means in which columns, rows and rows data keep changing
/*

Name	Network(Mbps)	Memory (MB)	 CPU (%)	Disk (MB/s)
Chrome	6.3 Mbps	    89.3 MB	     0.4%	    0.27 MB/s
System	9.6 Mbps	    72.5 MB	     8.2%	    0.54 MB/s
Firefox	1.5 Mbps	    92.6 MB	     2.3%	    0.79 MB/s
IE	    9.2 Mbps	    34.1 MB	     4.8%	    0.18 MB/s
Chrome CPU: 0%

scenario: For Chrome process get value of CPU load.
first Name column is fixed, but CPU column keeps changing every time. we have to find out cpu load for Chrome process(the row of chrome and cpu% change after refresh)

*/

//step1: first we have need to find the chrome process in first column(in whichever row it is) then we have to find the CPU%(it can be in any column) for that
//step2: then we have to compare that value with the value showing in line9(this value also keeps changing)

const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');

test('Verify Chrome CPU load in dynamic table', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/dynamic-table');

    //first thing whenever you want to work with table, we need to capture the entire table data, then we'll think about rows and columns
    //and tbody we required, bcz the table data is present inside the tbody
    const table = await page.locator('table.table tbody');
    await expect(table).toBeVisible();

    //now we need to repeat each and every row every time, to check where is 'Chrome' present.
    //read each row: lets find the no of rows first--> for this, first select all the rows then count the no
    const rows = await table.locator('tr');
    console.log('No of rows in the table:', await rows.count());
    expect(await rows.count()).toBe(4);
    
    let cpuPercentage = ''; //we have created this globally, bcz later we will compare it with other value
    for(let i=0; i<await rows.count(); i++){
        const row = rows.nth(i); //to capture the particular row
        const processName = await row.locator('td').nth(0).innerText();  //bcz for each row we need the data of ony frist column
        //now we got the process name for all the rows, but we required Chrome:
        if(processName==='Chrome'){
            //now in the same row, where Chrome is found, now we need too find cpu% in which ever column it moves to.
            //we need to capture one td value which has % symbol among these 4 td values
            //cpuPercentage = await row.locator('td:has-text("%")').innerText(); //css approach
            cpuPercentage = await row.locator('td', {hasText: '%'}).innerText(); //playwright syntax
            console.log('CPU load of Chrome:z', cpuPercentage);
            break;

        }
    }

//step2: compare with the yellow label value
let yellowBoxText = await page.locator('#chrome-cpu').innerText(); //it is printing the whole the text
console.log('cpu percentage from the yellow box', yellowBoxText);

/*if(yellowBoxText.includes(cpuPercentage)){
    console.log('cpu percentage of Chrome is equal');
}
else{
    console.log('cpu percentage of Chrome is equal');
}*/
await expect(yellowBoxText).toContain(cpuPercentage);

   

});