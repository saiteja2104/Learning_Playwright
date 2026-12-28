import {test, expect, Locator} from '@playwright/test';

test("Open Website and find Plawright Locators", async({page})=>{
    await page.goto("https://kshema.co");

    await page.getByRole('button',{name:'Accept necessary only'}).click();
    
    const Logo:Locator=page.locator("header").getByAltText("Kshema General Insurance Limited");

    await expect(Logo).toBeVisible();

    await page.getByRole('button', { name: 'Crop' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('link', { name: 'Kshema Sukriti', exact: true }).click();
    await page.waitForTimeout(1000);
    await expect(page.getByText('Premium starts at just INR 499')).toBeVisible();

    await expect(page.locator('h1').getByText('Sukriti')).toBeVisible();
    await page.getByLabel("Village/Pincode").fill("508244");

    await page.locator("//button[text()='Get Quote']/..").getByPlaceholder("Enter mobile number").fill("8019754517");


    

})