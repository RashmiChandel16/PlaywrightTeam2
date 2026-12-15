//Date picker is a customized element, it contains multiple elements, we can see diffrent kind of disgn on different web pages
//Date picker ui keeps changing so we need to change our automation code accordingly

const {test, expect} = require('@playwright/test');

test('Date Picker', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    
    //direct way
    //await page.fill('input#datepicker', '12/09/2026');

    //How to handle the date picker element using logic:
    //so the 1st step, before selecting the date from the date picker we should define, which year, which month, which date you want to select.
    //for that we are defining 3 different variables
    const year = "2026";
    const month = "December";
    const date = "1";

    //click the date input box to open the calendar:
    await page.locator('input#datepicker').click();

    //Now first we have to capture this month and year then we need to compare with expected which we defined above
    //if it is matching then we have to go and select the date if not matching then we need to click on arrow mark, so we need to click on this arrow button till we get the expected month and year
    //how many times we have to click the arrow icon, we don't know actually that's why we will use while loop
    while(true){
        const currentYear = await page.locator('.ui-datepicker-year').textContent();
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();
        //these two we need to compare with our expected year & month which we defined earlier which we want to select

        if(currentYear===year && currentMonth===month){  //if it is not matching then click on arrow(next) icon
            
           break;

        }

        await page.locator('[title="Next"]').click();

    }

    //once the year and month decided then we can go and select the date
    //to select the date in date picker we have 2 approached: 1st is we can capture all the dates in an array then we can repeat one by one and which ever is matching, we can go and select it.
    //2nd one is we can directly write one xpath locator and through this we can directly go and select the date from date picker

    //1st way how can we read the dates and how can we select the date using array approach
    //need to write a common locator which will able to match all the date elements in the calendar control
    /*const dates = await page.$$('a.ui-state-default'); //Note: $$ will return array of matching elements while .locator returns locator for matching elements
    for(const dt of dates){
        if(await dt.textContent()===date){
           await dt.click();
           break;
        }
    }*/
                     //or
    /*const dates = await page.locator('a.ui-state-default');
    for(let i=0; i<await dates.count(); i++){
        if(await dates.nth(i).textContent() === date){
            await dates.nth(i).click();
            break;
        }
    }*/

    //2nd way- direct date selection without using loop-using xpath(by using text function)
    await page.click(`//a[@class='ui-state-default'][text()='${date}']`); //${date} interpolation works only when we use backticks





    await page.waitForTimeout(10000);

});

//test datepicker 2