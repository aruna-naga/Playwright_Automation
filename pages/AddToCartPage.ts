import { expect, Locator, Page } from "@playwright/test";
 
 
export class AddToCartPage{
 
readonly verifycart:Locator;
readonly AddtoCartBtn:Locator;
readonly CartLink:Locator;
readonly checkoutBtn:Locator;
readonly firstName:Locator;
readonly lastName:Locator;
readonly zip:Locator;
readonly continueBtn:Locator;
readonly finishBtn:Locator;
readonly verification:Locator;
 
constructor(page:Page){
    this.verifycart=page.getByText('Sauce Labs Backpack')
     this.AddtoCartBtn=page.locator('#add-to-cart-sauce-labs-backpack')
 
    this.CartLink=page.locator('a[class="shopping_cart_link"]')
    this.checkoutBtn= page.getByText('Checkout')
    this.firstName=page.getByPlaceholder('First Name')
    this.lastName=page.getByPlaceholder('Last Name')
    this.zip=page.getByPlaceholder('Zip/Postal Code')
    this.continueBtn=page.locator('#continue')
    this.finishBtn=page.locator('#finish')
    this.verification=page.getByText('Thank you for your order!')
}
 
async addtoCart(){
    await this.AddtoCartBtn.click();
    await this.CartLink.click();
}
async verifyCart(){
    await this.verifycart.waitFor()
    await this.checkoutBtn.waitFor()
}
async checkout(){
    await this.checkoutBtn.click();
    await this.firstName.fill('John')
    await this.lastName.fill('Deo')
    await this.zip.fill('12121')
    await this.continueBtn.click()
 
}
 
async finishorder(){
    await this.finishBtn.waitFor()
    await this.finishBtn.click()
    await expect(this.verification).toBeVisible()
}
 
 
 
}
 