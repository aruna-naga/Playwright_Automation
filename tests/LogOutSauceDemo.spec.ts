import {test,expect} from '@playwright/test'
import { LogOutpage } from '../pages/LogOut'

test.beforeEach(async({page})=>{
   
    const logoutpage=new LogOutpage(page);
    await logoutpage.goto();

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

});

test('logout and verify',async({page})=>{

  const logoutpage=new LogOutpage(page);
  await logoutpage.logout1();
  await logoutpage.logoutverification();
});

