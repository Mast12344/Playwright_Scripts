import test, { expect } from "@playwright/test";
test.beforeEach(async({page})=>{
    await page.goto('http://orangehrm.qedgetech.com/')
    console.log('Running in beforeeach')
})
test.describe('Group of testCases',()=>{
    test('Login with valid data',async({page})=>{
        await page.locator('#txtUsername').fill('Admin')
    await page.locator('#txtPassword').fill('Qedge123!@#')
    await page.locator('#btnLogin').click()
       await expect(page).toHaveURL(/dashboard/)
       console.log('Executing Login with Valid data')
    });
    test('Login with Invalid data',async({page})=>{
         await page.locator('#txtUsername').fill('Admin34')
    await page.locator('#txtPassword').fill('Qedge123!@#')
    await page.locator('#btnLogin').click()
    const errormessage = await page.locator('#spanMessage').textContent()
    console.log(errormessage)
     console.log('Executing Login with InValid data')
    });
})
test.afterEach(async({page})=>{
    page.close()
    console.log('Running in Aftereach')
})
