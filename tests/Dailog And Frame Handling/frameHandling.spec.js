//this actual page embedded in the current page
/*Imagine you open a website. Inside that website, another webpage is displayed in a small section.
That inner webpage can be loaded inside an iframe (Inline Frame).
Main page = Parent page.
Embedded webpage = Frame (child page).
Note: page.locator() searches the main page, not inside the iframe.

How to handle frames in Playwright?
Playwright provides three important methods:
Method	        Purpose
frameLocator()	Locate elements inside an iframe
frame()	        Get a frame using its name or URL //capture that particular frame
frames()	    Get all frames attached to a page*/

const {test, expect} = require('@playwright/test');

test('frame handling test', async ({page}) => {
    await page.goto('https://demoqa.com/frames');
    const frame = page.frameLocator('#frame1');
    const heading = frame.locator('#sampleHeading');

    await expect(heading).toHaveText('This is a sample page');
});

//use other methods

test('frame handling all ways', async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');

    //lets check the total no of frames inside the current webpage: there is a method called page.frames()
    const allFrames = await page.frames(); //it will return an array of frames

    console.log(await page.frames().map(frame => frame.url())); // if you want to checkm the url of all frames

    const totalNoOfFrames= allFrames.length;
    console.log("Number of frames", totalNoOfFrames);

    //now lets try to interact with the lement inside the frame
    //2 ways: 
    //(i)one is using frameLocator() 
    //(ii)using Frame object: by using name or url of the frame that we pass inside the frame() method

    //approach1: using name/url of the embedded page(frame)
    //const frame1 = await page.frame('name');  //if name is available
    const frame1 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1'});  //get the frame into a variable
    //now we can directly interact with the particular element through theis frame
    //await frame1.fill('[name ="mytext1"]', 'rashmi'); //
    await frame1.locator('[name ="mytext1"]').fill('rashmi');


    //approach2: using page.frameLocator
    //we have to pass the locator of the frame
    await page.frameLocator("frame[src='frame_2.html']").locator('[name="mytext2"]').fill('chandel');
    //const frame2 = await page.frameLocator("frame[src='frame_2.html']");
    //await frame2.locator('[name="mytext2"]').fill('chandel');

    await page.waitForTimeout(5000);

});

//difference b/w page.frameLocator and page.frame()
