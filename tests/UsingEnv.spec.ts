import test from "@playwright/test";

test('Using Environment File',async({page})=>{
     await page.goto(process.env.BASE_URL!)
     await page.locator('#txtUsername').fill(process.env.USER_NAME!)
     await page.locator('#txtPassword').fill(process.env.PASS_WORD!)
     await page.locator('#btnLogin').click()
})
test('Using Environment File1',async({page})=>{
     await page.goto(process.env.BASE_URL!)
     await page.locator(process.env.USER_LOC!).fill(process.env.USER_NAME!)
     await page.locator(process.env.PASS_LOC!).fill(process.env.PASS_WORD!)
     await page.locator(process.env.LOGIN_LOC!).click()
})