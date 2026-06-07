import test from "@playwright/test";

test('Login Test',async({page})=>{
    //navigate to url
    await page.goto('http://orangehrm.qedgetech.com/')
    await page.waitForTimeout(2000)
    //enter username
    await page.locator("#txtUsername").first().fill('Admin',{force:true})
    //enter password
    await page.locator('#txtPassword').first().fill('Qedge123!@#',{force:true})
    //click login
    await page.locator('.button').click({clickCount:1})
})
