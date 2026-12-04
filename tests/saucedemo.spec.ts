import {test,expect,Page} from '@playwright/test';
test('practise the saucedemo',async({page})=>{

await page.goto("https://www.saucedemo.com/");
await page.waitForTimeout(1000);
const nextpage=page.locator("//div[text()='Swag Labs']");
await expect(nextpage).toBeVisible();
await page.waitForTimeout(1000);


const u_name=page.locator("//div[@class='form_group']/input[@placeholder='Username']");
const pwd=page.locator("//div[@class='form_group']/input[@placeholder='Password']");
const login=page.locator("//input[@id='login-button']");

await u_name.fill('standard_user');
await pwd.fill('secret_sauce');
await login.click();

await expect(page.locator("//div[@class='header_label']/div[text()='Swag Labs']")).toBeVisible();
await page.waitForTimeout(2000);

//const menu_button=page.locator("//div[@class='bm-burger-button']/button[text()='Open Menu']").click();
//await expect(page.locator("menu_button")).toBeVisible();
//await page.waitForTimeout(2000);


});