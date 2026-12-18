const { test, expect } = require('@playwright/test');

test('single file upload', async ({ page }) => {
        await page.goto('https://practice.expandtesting.com/upload#google_vignette');
        await expect(page).toHaveTitle('Files Upload page for Automation Testing Practice');

        await page.locator('#fileInput').setInputFiles('tests/Upload Files/img3.pdf');
        await expect(page.locator('#fileInput')).toHaveValue(/img3.pdf/);
    }
)

test('multiple file upload', async ({ page }) => {
        await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');


        await page.locator('#filesToUpload').setInputFiles(['tests/Upload Files/img1.jpg', 'tests/Upload Files/img2.jpg']);
        await expect(page.locator('#fileList li:nth-of-type(1)')).toHaveText('img1.jpg');
        await expect(page.locator('#fileList li:nth-of-type(2)')).toHaveText('img2.jpg');


        await page.locator('#filesToUpload').setInputFiles([]);
        await expect(page.locator('#fileList li')).toHaveText('No Files Selected');
    }
)


test('file upload from system', async ({ page }) => {
        await page.goto('https://sahitest.com/demo/fileUpload.htm');
        await page.locator('(//form/input)[1]').setInputFiles('E:/PlaywrightLearning/tests/Upload Files/img1.jpg');
    }
)

//absolute path
test('file upload test from system', async ({ page }) => {
        await page.goto('https://sahitest.com/demo/fileUpload.htm');
        await page.locator('(//form/input)[1]').setInputFiles('C:/Users/RashmiS/OneDrive/Desktop/error_msg.png');
        await expect(page.locator('(//form/input)[1]')).toHaveValue(/error_msg\.png$/);
        await page.waitForTimeout(10000);
    }
);

//file upload from system
