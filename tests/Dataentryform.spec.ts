import {test,expect,Page} from '@playwright/test';

import path from 'path';
 
//before the start of each test
 
test.beforeEach(async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/') //launch the url
    await page.waitForTimeout(2000) //giving short delay
});
 
test.only('Data Entry Form',async({page})=>{
 
    await page.locator("input[id='name']").fill("Test Automation")
    await page.waitForTimeout(1000);
    await page.locator("input[placeholder='Enter EMail']").fill("abcd@gmail.com")
   await page.waitForTimeout(1000);
    await page.locator("input[placeholder='Enter Phone']").fill('8904392121')
   await page.waitForTimeout(1000);
    await page.locator("//label[text()='Address:']/following-sibling::textarea").fill("Main Road ,Main Street, India,Country")
   await page.waitForTimeout(1000);
    const Malecheckbox= page.locator("input[id='male']");
    await Malecheckbox.check(); //for checkbox to check
    await expect(Malecheckbox).toBeChecked(); //to verify this checkbox is checked
 
    const Femalecheckbox= page.locator("input[id='female']");
    await expect(Femalecheckbox).not.toBeChecked(); //to verify this checkbox is not checked
 
 
});
 
test('Select options under dropdown country and color',async({page})=>{
   
    await page.locator('#colors').scrollIntoViewIfNeeded();
    await page.locator("#Country:").selectOption('Brazil');
    await page.waitForTimeout(2000)
    await expect(page.locator("#Country:")).toHaveValue("brazil");
    await page.locator("#Colors:").selectOption('White');
     await expect(page.locator("#Colors:")).toHaveValue("white");
});
 
test('dynamic start and stop button',async({page})=>{
    const startButton= page.getByRole('button',{name:'START'}); //Start button
    const stopButton=page.getByRole('button',{name:'STOP'});  //stop button
 
    //first check start button is visible and enabled
    await expect(startButton).toBeVisible();
    await expect(startButton).toBeEnabled();
 
    await startButton.click();
 
    //first check stop button is visible and enabled
    await expect(stopButton).toBeVisible();
    await expect(stopButton).toBeEnabled();
 
    await stopButton.click();
 
});
 

 test('Upload Single File',async({page})=>{
     
    const filePath=path.resolve('files/excel.xlsx')  //your setting the file path
 
    await page.locator('#singleFileInput').setInputFiles(filePath);
 
    await page.getByRole('button',{name:'Upload Single File'}).click();
 
    await expect(page.locator('#singleFileStatus')).toContainText('excel.xlsx') //it verifies the uploaded file name
 
    await page.waitForTimeout(2000);
   
});

test('Upload Multiple Files',async({page})=>{
     
    const files=[path.resolve('files/samples.pdf'),path.resolve('files/samples.txt')]  //your setting the file path
 
    await page.locator('#multipleFilesInput').setInputFiles(files);
 
    await page.getByRole('button',{name:'Upload Multiple Files'}).click();
 
    await expect(page.locator('#multipleFilesStatus')).toContainText('samples.pdf')
     //it verifies the uploaded file name
    await expect(page.locator('#multipleFilesStatus')).toContainText('samples.txt')
    await page.waitForTimeout(2000);
   
});

test('simple alert',async({page})=>{
 
    page.once('dialog',async dialog=>{
        console.log(dialog.message());
        expect(dialog.message).toBe('I am an alert box!')
        await dialog.accept(); //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Simple Alert').click()
     await page.waitForTimeout(3000);
 
});
 



test('Prmopt alert',async({page})=>{
 
    page.once('dialog',async dialog=>{
        console.log(dialog.message());
        expect(dialog.message).toBe('Please enter your name:')
        await dialog.accept('Nagarjun and Allu Krishna')
         //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Prompt Alert').click()
     await page.waitForTimeout(3000);
 
});