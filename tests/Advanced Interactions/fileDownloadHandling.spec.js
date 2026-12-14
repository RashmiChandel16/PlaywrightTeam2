//Note: we use page.waitForEvent('download') before clicking the Download button, to listen for and capture the download event triggered by the click.

const {test, expect} = require('@playwright/test');

const path = require('path');

test('file download handling', async ({page}) => {

    await page.goto('https://demoqa.com/upload-download');

    // Step 1: Wait for download and click Download
    const downloadPromise = page.waitForEvent('download');

    await page.locator('#downloadButton').click();

    // Step 2: Capture the download
    const download = await downloadPromise;

    // Step 3: Get downloaded file name
    console.log(await download.suggestedFilename());

    // Step 4: Save the file
    await download.saveAs(
        path.join(__dirname, 'downloads', await download.suggestedFilename())
    );
});

//absolute path check??

