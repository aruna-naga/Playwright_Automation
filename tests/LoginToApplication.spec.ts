import {test,expect} from '@playwright/test';

test('launching the browser',async({page})=>{

await page.goto('https://www.google.com');
await expect(page).toHaveTitle(/Google/); 

});