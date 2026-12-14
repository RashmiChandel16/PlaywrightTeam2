//Nested frames mean an iframe inside another iframe.
//first we capture the parent frame then we can capture all the child frames inside it using childFrames() method
const { test, expect } = require('@playwright/test');

test('Handle Nested Frames', async ({ page }) => {

    await page.goto('https://demoqa.com/nestedframes');

    // Step 1: Access parent iframe
    const parentFrame = page.frameLocator('#frame1');

    // Step 2: Verify parent frame text
    await expect(parentFrame.locator('body')).toContainText('Parent frame');

    // Step 3: Access child iframe inside parent iframe
    const childFrame = parentFrame.frameLocator('iframe');

    // Step 4: Verify child iframe text
    await expect(childFrame.locator('body')).toContainText('Child Iframe');

});

test('nested frame example', async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');

    const parentFrame = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3'});
    const childFrames = await parentFrame.childFrames(); //this will return a array of all child frames
    //await childFrame[0].locator('#wSDd7b > div:nth-child(1) > div > a').click();
    await childFrames[0].locator('#i6 > div.vd3tt > div').click();

    //2nd approach
    const parentFrame1 = await page.frameLocator('[src="frame_3.html"]');
    const childFrame1 = await parentFrame.frameLocator('iframe[src="https://docs.google.com/forms/d/e/1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg/viewform?embedded=true"]');
    await childFrame1.locator('#i21 .uHMk6b.fsHoPb').check();



    //await page.waitForTimeout(5000);
});