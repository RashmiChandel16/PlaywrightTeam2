async function datePicker(page, year, month, date, time) {

    //await page.goto('https://demoqa.com/date-picker');

    //await page.locator('.react-datepicker__year-dropdown-container').click();

    await page.locator('#dateAndTimePickerInput').click();
    await page.locator('.react-datepicker__year-read-view').click();
    await page.locator('.react-datepicker__year-dropdown div[tabindex="0"]').filter({hasText: `${year}`}).click();
    await page.locator('.react-datepicker__month-dropdown-container').click();
    await page.locator('.react-datepicker__month-dropdown div').filter({hasText: `${month}`}).click();
    //await page.getByRole('gridcell', { name: 'Choose Wednesday, January 27th,' })click();
    //await page.locator(`.react-datepicker__day--0${date}`).nth(1).click();
    await page.locator('.react-datepicker__day:not(.react-datepicker__day--outside-month)').filter({hasText: `${date}`}).click();
    await page.locator('.react-datepicker__time-list li').filter({hasText: `${time}`}).click();

}

module.exports = { datePicker };