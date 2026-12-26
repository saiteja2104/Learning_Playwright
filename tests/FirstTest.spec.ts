//test and Expect --built in Funccion
//test is used in create test and Expect is used for Assertions

import {test,expect} from '@playwright/test';

//fixture - global variable : page, browser
test("Open Kshema Website and Verify title",async ({page})=>{

    await page.goto("https://kshema.co");
    console.log(await page.title());
    await expect(page).toHaveTitle("Trusted General Insurance Solutions for Bharat | Kshema General Insurance");
    console.log("Title verified successfully");
})

