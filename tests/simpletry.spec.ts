import {test, expect} from '@playwright/test';
test('Login and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click()

     await page.locator('#react-burger-menu-btn').click();
     await page.waitForTimeout(2000); 

     await page.locator('#logout_sidebar_link').click();
      await page.waitForTimeout(2000); 





});