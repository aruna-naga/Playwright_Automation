import { Locator,expect,Page } from "@playwright/test";

export class AddProduct{

readonly addtocart:Locator;
readonly shoppingcart:Locator;
readonly verifycart:Locator;

constructor(readonly page:Page){

 this.addtocart=page.locator('#add-to-cart-sauce-labs-backpack');
 this.shoppingcart=page.locator('#shopping_cart_link');
 this.verifycart=page.getByText('Swag Labs');

}

 async goto(){
     await this.page.goto('/',{waitUntil:'domcontentloaded',timeout:60000})
   }

async add(){

    await this.addtocart.click();
    await this.shoppingcart.click();
    await this.page.waitForTimeout(3000);


}

async verify(){

     await expect(this.verifycart).toBeVisible();

}
}