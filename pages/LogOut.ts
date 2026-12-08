import { expect, Locator, Page } from "@playwright/test";


export class LogOutpage{

readonly openmenu:Locator;
readonly logout:Locator;
readonly mainpage:Locator;

constructor(readonly page:Page){

   this.openmenu=page.locator('#react-burger-menu-btn')
   this.logout=page.locator('#logout_sidebar_link')
   this.mainpage=page.getByText('Swag Labs')

}

async goto(){
 await this.page.goto('/',{waitUntil:'domcontentloaded',timeout:60000})
}

async logout1()
{
await this.openmenu.click();
await this.page.waitForTimeout(3000);
await this.logout.click();
await this.page.waitForTimeout(3000);

}

async logoutverification(){

    await expect(this.mainpage).toBeVisible();
}

}
