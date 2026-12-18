const {test, expect} = require('@playwright/test');

import { datePicker } from '../../utils/datePicker.js';

test('Date Picker', async ({page}) => {

    await page.goto('https://demoqa.com/date-picker');

    await datePicker(page, '2025', 'January', '28', '05:00');

    await expect(page.locator('#dateAndTimePickerInput')).toHaveValue('January 28, 2025 5:00 AM');

    await page.waitForTimeout(3000);
        
    });

