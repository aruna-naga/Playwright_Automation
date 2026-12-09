import { expect,test } from "@playwright/test";
import { LoginPage } from '../pages/LoginPage';
import { LogOutpage } from '../pages/LogOut';
import { AddToCartPage } from "../pages/AddToCartPage";


test.beforeEach(async({page})=>{

   const loginpage=new LoginPage(page);
  await loginpage.goto();
  await loginpage.login("standard_user","secret_sauce")

});

test('Add and confirm Product',async({page})=>{
    const addProduct=new AddToCartPage(page);
    await addProduct.addtoCart();
    await addProduct.verifyCart();
    await addProduct.checkout();
    await addProduct.finishorder();
 
});

test.afterEach(async({page})=>{

    const logout=new LogOutpage(page);
    await logout.logout1();
    await logout.logoutverification();

});