import {test,expect,Page} from '@playwright/test'

async function login(page:Page, username:string, password:string){
    await page.goto("https://www.saucedemo.com/");
    await expect(page.getByText('Swag Labs')).toBeVisible();
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Username').fill(username)
    await page.waitForTimeout(3000);
    await page.locator('#password').fill(password)
    await page.waitForTimeout(3000);
    await page.locator('#login-button').click()
    await page.waitForTimeout(3000);
}

 test('launch the application and login',async({page})=>{

    await login(page,'standard_user','secret_sauce') ;
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.waitForTimeout(1000);
    await expect(page.getByText('Remove')).toBeVisible();
    await page.waitForTimeout(1000);
    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();
    await page.waitForTimeout(1000);
    await expect(page.getByText('Remove').nth(1)).toBeVisible();
    await page.waitForTimeout(1000);
    await page.locator('#add-to-cart-sauce-labs-bike-light').click(); 
    await page.waitForTimeout(1000);
     await expect(page.getByText('Remove').nth(2)).toBeVisible();
     await page.waitForTimeout(1000);

    await page.locator('.shopping_cart_link').click();
   // await page.waitForTimeout(2000);

    await expect(page.getByText('Your Cart')).toBeVisible();
    await page.waitForTimeout(1000);
     
    await expect(page.locator('.cart_item')).toHaveCount(3); 

    await page.getByText('Remove').nth(0).click();
    await expect(page.locator('.cart_item')).toHaveCount(2);
 
    await page.getByRole('button',{name:'checkout'}).click();
    await expect(page.getByText('Checkout: Your Information')).toBeVisible();
    await page.waitForTimeout(1000);

    await page.getByPlaceholder('First Name').fill('Aruna');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Last Name').fill('Naga');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await page.waitForTimeout(1000);
        

});