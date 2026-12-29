import {test,expect,Locator} from '@playwright/test'

test('Verify to perform actions', async({page})=>{

    await page.goto("https://kshema.co/");

    await expect(page.locator('header').getByAltText('Kshema General Insurance Limited')).toBeVisible();

    const pincode:Locator= page.getByPlaceholder('Enter village/pincode');

    await expect(pincode).toBeVisible();
    await expect(pincode).toBeEnabled();

    await pincode.fill('508244');

    const secondPincode:string=await pincode.inputValue();

    expect(secondPincode).toBe('508244');

    await page.waitForTimeout(3000);

    

})