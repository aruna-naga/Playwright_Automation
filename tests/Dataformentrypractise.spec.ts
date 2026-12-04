import {test,expect,Page} from'@playwright/test';

import path from 'path';

test('Data Entry Form',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')  
await page.locator("//input[@id='name']").fill("Aruna");
await page.waitForTimeout(1000);
await page.locator("//input[@placeholder='Enter EMail']").fill("abc@gmail");
await page.waitForTimeout(1000);
await page.mouse.wheel(0,400);
//await page.locator("//input[@type='text' and @id='phone']").fill("123456");
await page.locator("//div[@class='form-group']/input[@id='phone']").fill("123456");
await page.waitForTimeout(1000);

await page.locator("//div[@class='form-group']/textarea[@id='textarea']").fill("area,area,area");
await page.waitForTimeout(1000);

await page.locator("//div[@class='form-check form-check-inline']/label[normalize-space()='Male']").check();
await page.waitForTimeout(1000);

await page.locator("//input[@id='female']").uncheck();
await page.waitForTimeout(1000);

await page.locator("//input[@id='sunday']").check();
await page.waitForTimeout(1000);

await page.locator("//input[@id='monday']").check();
await page.waitForTimeout(1000);

await page.locator("//input[@id='tuesday']").check();
await page.waitForTimeout(1000);

//await page.locator("//select[@class='form-control']/option[normalize-space()='United States']").selectOption('United States');
//await page.waitForTimeout(1000);


//await page.locator("//select[@class='form-control']/option[normalize-space()='India']").selectOption('India');
//await expect(page.locator("//select[@class='form-control']/option[normalize-space()='India']")).toHaveValue('India');

const countryDropdown=page.locator("//select[@id='country']");
await countryDropdown.selectOption("India");
await expect(countryDropdown).toHaveValue('india');
await page.waitForTimeout(1000);


///await page.locator("//select[@id='colors']/option[normalize-space()='Red']").selectOption('Red');
//await expect(page.locator("//select[@id='colors']/option[normalize-space()='Red']")).toHaveValue('Red');

const scrollColors=page.locator("//select[@id='colors']");
//await scrollColors.scrollIntoViewIfNeeded();
await page.mouse.wheel(0,400);
await page.waitForTimeout(1000);
await scrollColors.selectOption('Red');
await expect(scrollColors).toHaveValue('red');
await page.waitForTimeout(1000);

const sortList=page.locator("//select[@id='animals']");
await sortList.selectOption('Elephant');
await expect(sortList).toHaveValue('elephant');
await page.waitForTimeout(1000);

const datepicker1=page.locator("//input[@id='datepicker']");
await datepicker1.click();
await datepicker1.fill('12/15/1978');
await expect(datepicker1).toHaveValue('12/15/1978');
await page.waitForTimeout(2000);
});



test('Upload Single File',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');  
     
    const filePath=path.resolve('files/excel.xlsx') ; //your setting the file path
 
    await page.locator("//input[@id='singleFileInput']").setInputFiles(filePath);

    await page.getByRole('button',{name:'Upload Single File'}).click();    
 
    await expect(page.locator('#singleFileStatus')).toContainText('excel.xlsx') //it verifies the uploaded file name
 
    await page.waitForTimeout(2000);
   
});

test('upload pdf file',async({page})=>{

      await  page.goto('https://testautomationpractice.blogspot.com/'); 

       const filePath=path.resolve('files/samples.pdf') ;
       
       await page.locator("//input[@id='singleFileInput']").setInputFiles(filePath);

        await page.getByRole('button',{name:'Upload Single File'}).click();
        
        await expect(page.locator('#singleFileStatus')).toContainText('samples.pdf')

        await page.waitForTimeout(2000);



});

test('upload txt file',async({page})=>{

      await  page.goto('https://testautomationpractice.blogspot.com/'); 

       const filePath=path.resolve('files/samples.txt') ;
       
       await page.locator("//input[@id='singleFileInput']").setInputFiles(filePath);

        await page.getByRole('button',{name:'Upload Single File'}).click();
        
        await expect(page.locator('#singleFileStatus')).toContainText('samples.txt')

        await page.waitForTimeout(2000);



});