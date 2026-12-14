/*An assertion is a statement used to verify whether the actual result matches our expected result.
For example:
Suppose you are testing a login page. After entering valid credentials and clicking Login, you expect the dashboard to appear.
await expect(page.locator('#dashboard')).toBeVisible();
*/
//Auto-retrying means Playwright automatically retries an assertion until the expected condition is met or the timeout is reached.
/*
toBeVisible()	Checks visibility
toBeHidden()	Checks whether element is hidden
toBeEnabled()	Checks enabled state
toBeDisabled()	Checks disabled state
toBeChecked()	Checks checkbox state
toHaveText()	Checks element text
toHaveValue()	Checks input value
toHaveCount()	Checks element count
toHaveTitle()	Checks page title
*/

//await expect(dropdown).toBeVisible();
//await expect(dropdown).toBeEnabled();

//Non-retrying means Playwright checks the condition once. It does not automatically retry the assertion.
/*
toBe()	Checks equality
toEqual()	Checks deep equality
toContain()	Checks whether a value exists
toBeTruthy()	Checks truthy value
toBeFalsy()	Checks falsy value
toBeGreaterThan()	Checks greater value
toBeLessThan()	Checks smaller value
*/

//const count = await dropdownOptions.count();
//expect(count).toBe(10);

/*
Auto-Retrying	                     Non-Retrying
Automatically retries	             Checks only once
Waits for expected condition         Doesn't wait for expected condition
Has an assertion timeout	         No automatic retry timeout
Generally used with web elements	 Generally used with JS values
Uses locator and web assertions	Uses ordinary value assertions
*/

//expect(await dropdown.count()).toBe(10); //First statement: Gets the current count and checks it once

//await expect(dropdown).toHaveCount(10);  //Automatically retries until the count becomes 10 or the timeout expires

//example js methods-non retrying
//playwright- auto retrying
//example