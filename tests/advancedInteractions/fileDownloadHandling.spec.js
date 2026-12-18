//Note: we use page.waitForEvent('download') before clicking the Download button, to listen for and capture the download event triggered by the click.

const {test, expect} = require('@playwright/test');

const path = require('path');  //This imports Node.js's built-in Path module. The path module helps us work with file and folder paths.
//For example, in Playwright download handling, we use it to construct the destination path.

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



//absolute path download handling
test('Download file using absolute path', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/download');

    // Wait for download event and click download link
    const downloadPromise = page.waitForEvent('download');

    await page.getByRole('link', { name: 'some-file.txt' }).click();

    const download = await downloadPromise;

    // Get downloaded file name
    const fileName = download.suggestedFilename();

    console.log('Downloaded file:', fileName);

    // Define absolute path
    const filePath = path.join(
        'E:\\DownloadTesting\\Downloads',
        fileName       //if you want to save the file with the same name as suggested by the browser, you can use download.suggestedFilename() to get the original file name and append it to your desired directory path. 
        //But if you want to save the file with a different name, you can replace download.suggestedFilename() with your desired file name. for example, 'myDownloadedFile.txt'.
    );

    // Save file at the specified location
    await download.saveAs(filePath);

    console.log('File saved at:', filePath);

});



/*
const path = require('path');
const fs = require('fs');
- path → to create Folder/file's path
- fs → to create folder.
*/



