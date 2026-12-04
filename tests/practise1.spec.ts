import {test, expect} from '@playwright/test';

test('login page practise', async({page})=>{

    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle(/saucedemo/);

    await page.waitForTimeout(2000);

    await page.locator('#id="user-name"').fill('standard_user');
    await page.waitForTimeout(2000);

    await page.getByPlaceholder('#Password').fill('secret_sauce');
    await page.waitForTimeout(2000);

    await page.locator('id=login-button').click();
    await page.waitForTimeout(2000);

    await expect(page.getByText('Swag Labs')).toBeVisible();












});