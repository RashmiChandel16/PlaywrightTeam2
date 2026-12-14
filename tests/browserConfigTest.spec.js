/*

Three main ways to configure a browser
Way 1: playwright.config.js
Configure the default settings or create browser projects for the whole test suite.
Way 2: test.use()
Configure options for a particular test file or a test.describe() group.
Way 3: Command-line options
Select an already configured project or change execution behavior when running tests.

What can we configure?
browserName-->Select Chromium, Firefox, or WebKit
channel-->Select a supported branded browser, such as Chrome or Edge
headless-->Decide whether the browser window is visible
viewport-->Set the browser page's width and height
locale-->Set the browser's locale
timezoneId-->Set the browser's timezone
permissions-->Grant supported permissions, such as geolocation
test.use()-->Configure options for a test file or describe block
playwright.config.js-->Configure project-wide defaults and browser projects

Note: Project-specific settings settings can override common settings.

*/
