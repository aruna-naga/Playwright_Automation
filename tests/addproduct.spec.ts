import { expect,test } from "@playwright/test";
import { AddProduct } from "../pages/AddProduct";

test.beforeEach(async({page})=>{

const addproduct=new AddProduct(page);
await addproduct.goto();
//await addproduct.add();

await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();


});

test('add product and verify', async({page})=>{

const addproduct=new AddProduct(page);

await addproduct.verify();

})