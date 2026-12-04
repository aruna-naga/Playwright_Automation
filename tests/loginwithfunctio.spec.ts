import {test,expect,Page} from '@playwright/test';

async function login(page:Page,username:string,password:string){
     test.only('Login and Logout', async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.waitForTimeout(2000);
     await page.getByPlaceholder('Username').fill(username) //entering the username using fill
     await page.waitForTimeout(3000);
     await page.locator('#password').fill(password)      //entering the password using fill inside locator we have written id
     await page.waitForTimeout(3000);
     await page.locator('#login-button').click() //used to click on login button
     await page.waitForTimeout(3000);
 
});


test('login with function',async({page})=>{
await login(page,'standard_user','secret_sauce');
await expect(page.locator("//div[text()='Swag Labs']")).toBeVisible();

 });
 
    
test('Select Dropdown values',async({page})=>{
 
     await login(page,'standard_user','secret_sauce') //calling of a funtion
 
     await expect(page.getByText('Products')).toBeVisible();
     
     await page.locator('.product_sort_container').selectOption('Price (low to high)');
 
     await page.waitForTimeout(2000);
 
     await expect(page.locator('.product_sort_container')).toHaveValue('Price (low to high)')
 
 
});

//await expect(page.locator('[data-test="active-option"]')).toHaveText('Name (Z to A)');


//
test('verify dyamic catalog spinner',async({page})=>{
 await login(page,'standard_user','secret_sauce')
     await page.getByText('Open Menu').click();
     await page.getByText('Dynamic Catalog').click();
     await page.getByText('Spinner').click();
 
     await expect(page.locator('.dynamic_catalog_spinner_grid')).toBeHidden();
      await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
 
 
});//