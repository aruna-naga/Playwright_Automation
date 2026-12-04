import {test,expect,Page} from '@playwright/test';

import path from 'path';
 
//before the start of each test
 
test.beforeEach(async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/') //launch the url
    await page.waitForTimeout(2000) //giving short delay
});

test('alert test',async({page})=>{

 page.once('dialog',async dialog=>{
        console.log(dialog.message());
        expect(dialog.message()).toBe('I am an alert box!');
        await dialog.accept(); //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Simple Alert').click()
     await page.waitForTimeout(3000);
 
});
 


test('Prmopt alert',async({page})=>{
 
    page.once('dialog',async dialog=>{
        console.log(dialog.message());
        expect(dialog.message()).toBe('Please enter your name:')
        await dialog.accept('Nagarjun and Allu Krishna')
         await page.waitForTimeout(3000);
         //this command is used to handle the alert and click on ok button
    });
 
    await page.waitForTimeout(2000);
    await page.getByText('Prompt Alert').click()
     await page.waitForTimeout(3000);
 
});



test('New Tab',async({page})=>{
 
    //start waiting for the new tab to open
 
    const newTabPromise = page.waitForEvent('popup');  //original page is waiting for the new tab to open
    await page.getByText('New Tab').click();
    await page.waitForTimeout(2000);
 
    const newTab= await newTabPromise; //new tab opens after clicking the new tab button
     await page.waitForLoadState('load');
    await page.waitForTimeout(4000);
   await expect(newTab).toHaveURL('https://www.pavantestingtools.com');
 
    await newTab.close();
    await page.bringToFront(); //coming to previous tab
    await page.waitForTimeout(3000);
 
});

test('New window',async({page})=>{
 //start waiting for the new Window to open
 
    const newWindowPromise = page.waitForEvent('popup');  //original page is waiting for the new tab to open
    await page.getByText('Popup Windows').click();
    await page.waitForTimeout(2000);
 
    const window= await newWindowPromise; //new Window opens after clicking the new tab button
     await page.waitForLoadState();
    await page.waitForTimeout(2000);
    console.log(await page.title())
    await expect(window).toHaveURL('https://www.selenium.dev/');
 
    await window.close();
    await page.bringToFront(); //coming to previous window
 
});

test('Handling more than one window',async({page})=>{
 const orginalWindow=page;
 
 const firstwrindow1=page.waitForEvent('popup');
 await page.getByText('Popup Windows').click();
  await page.waitForTimeout(2000);
  const window=await firstwrindow1;
  await window.waitForLoadState();
  console.log(await window.title());
  await expect(window).toHaveURL('https://www.selenium.dev/');
  await expect(window).not.toHaveURL('https://www.pavantestingtools.com/');
 await window.close();
 
 const secondwindow=page.waitForEvent('popup');
 
 await orginalWindow.bringToFront();//this command is used to bring the original page to front
  await page.waitForTimeout(2000);
    console.log(await page.title())
});

test('mouse hover action',async({page})=>{
 
    const mousehover=page.getByText('Point Me');
 
    const mobiles=page.locator('.dropdown-content',{hasText:'Mobiles'});
 
    const laptops=page.locator('.dropdown-content',{hasText:'Laptops'});
   
    await expect(mobiles).toBeHidden();
    await expect(laptops).toBeHidden();
    await page.waitForTimeout(2000);
    await mousehover.hover();
     await page.waitForTimeout(2000);
     await expect(mobiles).toBeVisible();
     await expect(laptops).toBeVisible();
 
     await mobiles.click();
 
 
});


test('double click action',async({page})=>{
 
     await page.getByText('Copy Text').dblclick();// double click
 await page.waitForTimeout(2000);
 await expect(page.locator('#field2')).toHaveValue('Hello World!');
  await page.waitForTimeout(2000);
 
});


test('Drag and Drop action',async({page})=>{
  const source =page.locator('#draggable')
  const target=page.locator('#droppable')
 
  await source.dragTo(target);
  await page.waitForTimeout(2000);
  await expect(target).toHaveText('Dropped!');
});


 test('verify labels and links',async({page})=>{


  await expect(page.getByText('Samsung',{exact:true})).toBeVisible();  //label
 
  await expect(page.getByRole('link',{name:'Apple',exact:true})).toBeVisible();
 
  const label =['Samsung','Real Me','Moto']

  for(const labelnames of label){

    await expect(page.getByRole('label',{name:labelnames,exact:true})).toBeVisible();
  }
 
  const links =['Apple','Lenovo','Dell']
 
  for(const linknames of links){
    await expect(page.getByRole('link',{name:linknames,exact:true})).toBeVisible();
  }
 

});


test('Capture Dyanamic Values',async({page})=>{
const values=await page.locator('#displayValues strong');
 
await page.getByText('Samsung').scrollIntoViewIfNeeded();

const chromeprocess=await values.nth(0).textContent();
const memorsize= await values.nth(1).textContent();
 const chromespeed=await values.nth(2).textContent();
 const firefoxspace=await values.nth(3).textContent();

 console.log(chromeprocess);
console.log(memorsize);
 console.log(chromespeed); 
 console.log(firefoxspace);

});


test('Download text file',async({page})=>{
   await page.getByText('Download Files').click();
 
   await page.locator('#inputText').fill("I am downloading a file")
   await page.waitForTimeout(2000);
   await page.locator('#generateTxt').click()
   await page.locator('#txtDownloadLink').waitFor({state:'visible'})
 
   const downloadPromise=page.waitForEvent('download');
 
   await page.locator('#txtDownloadLink').click();
 
   const download=await downloadPromise;
   await download.saveAs(path.resolve('downloads',download.suggestedFilename()))
   expect(download.suggestedFilename()).toContain('info.txt');
});


test('Download pdf file',async({page})=>{
   await page.getByText('Download Files').click();

   await page.locator('#inputText').fill("I am downloading a pdf file")
   await page.waitForTimeout(2000);
   await page.locator('//button[@id="generatePdf"]').click()
   await page.locator('#pdfDownloadLink').waitFor({state:'visible'})
 
   const downloadPromise=page.waitForEvent('download');
 
   await page.locator('#pdfDownloadLink').click();
 
   const download=await downloadPromise;

   await download.saveAs(path.resolve('downloads',download.suggestedFilename()))
   expect(download.suggestedFilename()).toContain('info');
});

test('download pdf with browser',async({page})=>{

await page.getByText('Download Files').click();
await page.locator('#inputText').fill("Sreemaatha");
await page.waitForTimeout(2000);
await page.locator("//button[text()='Download PDF File']").click();

await page.goto("blob:https://testautomationpractice.blogspot.com/362975e0-bd82-4331-9bbb-67ce65381647")
await page.waitForTimeout(2000);


});


test('verify static table size',async({page})=>{
 
  const table = page.locator('table[name="BookTable"]')
   
  await expect(table.locator('tr')).toHaveCount(7); //verifying the number of rows in the table
 
  await expect(table.locator('th')).toHaveCount(4); //verifying the number of col in the table
 
  await expect(table.locator('td')).toHaveCount(24);
 
  await expect(table.locator('th')).toHaveText(['BookName','Author','Subject','Price'])

 
});
 
test('verify subject in the table',async({page})=>{
  const subjects =page.locator('table[name="BookTable"] tr td:nth-child(3)')
 
  await expect(subjects).toHaveText(['Selenium','Java','Javascript','Selenium','JAVA','Javascript'])
 
});

test('verify bookname in the table',async({page})=>{
  const subjects =page.locator('table[name="BookTable"] tr td:nth-child(1)')
 
  await expect(subjects).toHaveText(['Learn Selenium','Learn Java','Learn JS','Master In Selenium','Master In Java','Master In JS'])
 
});

test('verify author in the table',async({page})=>{
  const subjects =page.locator('table[name="BookTable"] tr td:nth-child(2)')
 
  await expect(subjects).toHaveText(['Amit','	Mukesh','	Animesh','Mukesh','Amod','Amit'])
 
});

test('verify price in the table',async({page})=>{
  const subjects =page.locator('table[name="BookTable"] tr td:nth-child(4)')
 
  await expect(subjects).toHaveText(['300','500','300','3000','2000','1000'])
 
});

test.only('select desktop computer from the pagination table',async({page})=>{
 
    const pagecount =await page.locator('#pagination li a').count();
 
    let desktopcamera= page.getByText('Desktop Computer')
 
    for(let i=0; i< pagecount; i++){
        if(await desktopcamera.count()==0){
            await page.locator('#pagination li a').nth(i).click();
            await page.waitForTimeout(2000)
            expect(desktopcamera).toBeVisible()
    }
}
 
});
 