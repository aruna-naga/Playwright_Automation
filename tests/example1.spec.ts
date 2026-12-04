import {test, expect} from '@playwright/test';

test.only('Login and Logout', async ({ page }) => {
 
    await page.goto('https://www.saucedemo.com/');
 
    // Verify Swag Labs text
    await expect(page.getByText('Swag Labs')).toBeVisible();
 
    // Enter username
    await page.getByPlaceholder('Username').fill('standard_user');
 
    // Enter password
    await page.locator('#password').fill('secret_sauce');
 
    // Click login button
    await page.locator('#login-button').click();
 
    // Verify Products page
    await expect(page.getByText('Products')).toBeVisible();
 
    // Click hamburger menu
    await page.locator('#react-burger-menu-btn').click();
 
    // Click logout
    await page.locator('#logout_sidebar_link').click();
 
    // Verify logout successful
    await expect(page.locator('#login-button')).toBeVisible();
 
});