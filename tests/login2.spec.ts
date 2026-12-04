import {test,expect} from '@playwright/test'
test('Login and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username
     
     await page.waitForTimeout(3000);
     await page.locator('#password').fill('secret_sauce')     
      //entering the password using fill inside locator we have written id
      
     await page.waitForTimeout(3000);
     await page.locator('#login-button').click() //used to click on login button
     
     await page.waitForTimeout(3000);
     await expect(page.getByText('Products')).toBeVisible();
 
     //Add Product to the Cart
 await page.locator('#add-to-cart-sauce-labs-backpack').click();
 
     await expect(page.getByText('Remove')).toBeVisible();
     await page.waitForTimeout(3000);
     

     await page.locator('.shopping_cart_link').click();
     await expect(page.getByText('Checkout')).toBeEnabled();
     await page.getByText('Checkout').click();
     
     
     await page.getByPlaceholder('First Name').fill('Allu Krishne');
       await page.waitForTimeout(3000);
     await page.getByPlaceholder('Last Name').fill('Aruna');
       await page.waitForTimeout(3000);
     await page.locator('#postal-code').fill('12121');
       await page.waitForTimeout(3000);

     await page.locator('#continue').click();

     await page.waitForTimeout(3000);

     await page.getByText('Finish').click();
     await page.getByRole('heading',{name:'Thank you for your order!'})
 
//for partial verification of text

        await page.getByText('Your order has been dispatched',{exact:false})
     //full text
    
     await page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!',{exact: true})

});