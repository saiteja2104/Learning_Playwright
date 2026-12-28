import {test, expect, Locator} from '@playwright/test';

test("Open Website and find Plawright Locators", async({page})=>{
    await page.goto("https://kshema.co");
    
    const Logo:Locator=page.locator("header").getByAltText("Kshema General Insurance Limited");

    await expect(Logo).toBeVisible();

    await page.getByRole('button', { name: 'Crop' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('link', { name: 'Kshema Sukriti', exact: true }).click();
    await page.waitForTimeout(1000);
    await expect(page.getByText('Premium starts at just INR 499')).toBeVisible();
    

})