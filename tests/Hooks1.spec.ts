import test from "@playwright/test";

test.beforeEach(async({page})=>{
    await page.goto('http://orangehrm.qedgetech.com/')
    await page.locator('#txtUsername').fill('Admin')
    await page.locator('#txtPassword').fill('Qedge123!@#')
    await page.locator('#btnLogin').click()
    console.log('Running in BeforeEach')
})
test('Admin Test',async({page})=>{
    await page.locator('#menu_admin_viewAdminModule').click()
    console.log("Executing AdminTest")
})
test('Pim Test',async({page})=>{
    await page.locator('#menu_pim_viewPimModule').click()
    console.log("Executing PimTest")
})
test('leave Test',async({page})=>{
    await page.locator('#menu_leave_viewLeaveModule').click()
    console.log("Executing LeaveTest")
})
test.afterEach(async({page})=>{
    page.close()
    console.log('Running in AfterEach')
})
