
import {test,expect} from '@playwright/test'
test('Count total number of products',async({page})=>{
       await page.goto('https://www.saucedemo.com/');
    // await expect(page).toHaveTitle(/saucedemo/);
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
 
     await page.waitForTimeout(3000);
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
      await page.waitForTimeout(3000);
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
      await page.waitForTimeout(3000);
     await page.locator('#login-button').click() //used to click on login button
    await page.waitForTimeout(3000);
     await expect(page.getByText('Products')).toBeVisible();
 
     const productNamescount=await page.locator('.inventory_item_name').count();
     console.log("Product name"+productNamescount);
     //verify the count
     expect(productNamescount).toBe(6);
});