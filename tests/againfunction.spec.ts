import {test,expect,Page} from '@playwright/test';
test('trying with function', async({page})=>{
await page.goto('https://www.saucedemo.com/');

await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') 
     await page.waitForTimeout(1000);//entering the username using fill
     await page.locator('#password').fill('secret_sauce')   
        await page.waitForTimeout(1000);   //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click() //used to click on login button
     await expect(page.getByText('Products')).toBeVisible();
   await page.waitForTimeout(1000);

});
