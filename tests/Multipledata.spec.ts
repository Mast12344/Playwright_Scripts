import test from "@playwright/test";
//store login data into object array
const loginData = [
    { user: "Admin", pass: "Qedge123!@#" },
    { user: "Ranga", pass: "Qedge123!@#" },
    { user: "Admin", pass: "Qedge" },
    { user: "", pass: "Qedge123!@#" },
    { user: "Admin", pass: "" },
    { user: "Admin", pass: "Qedge123!@#" }
];
//iterate login data
for (let i = 0; i < loginData.length; i++) {
    const data = loginData[i];
    
    // Append the index to ensure uniqueness
    test(`Login test for user ${data.user} - Row ${i + 1}`, async ({ page }) => {
        await page.goto('http://orangehrm.qedgetech.com/');
        await page.waitForTimeout(3000)
        const userName = page.locator('input#txtUsername')
        await userName.clear()
        await userName.fill(data.user)
        //capture enter username
        const usernameEnter = userName.inputValue()
        console.log(`username Enter value ${usernameEnter}`)
        const password = page.locator('input#txtPassword')
        await password.clear()
        await password.fill(data.pass)
        //capture enter password
        const passwordEntered = password.inputValue()
        console.log(`password Enter value${passwordEntered}`)
        await page.locator('input#btnLogin').click()
        const Expected ="dashboard"
        const Actual = await page.url()
        if(Actual.endsWith(Expected))
        {
            console.log("Login Success::"+Expected+"   "+Actual+"    "+"Test Pass")
        }
        else
        {
            //capture error message
            const Error_Message = await page.locator('span#spanMessage').innerText()
            console.log(Error_Message+"     "+Expected+"      "+Actual+"    "+"TestFail")
        }


    })
}

test("Handling multilistbox",async({page})=>{
    await page.goto('file:///D:/MultiListboxHtmlpage.html')
    await page.waitForTimeout(3000)
    //select options using label
    await page.locator("[name='multiSelection']").selectOption([{label:'brown'},{label:'silver'}])
 await page.waitForTimeout(3000)
 //slect options using value
 await page.locator("[name='multiSelection']").selectOption([{value:'blue'},{value:'white'}])
  await page.waitForTimeout(3000)
 //select optins using index
 await page.locator("[name='multiSelection']").selectOption([{index:3},{index:5},{index:6}])
  await page.waitForTimeout(3000)
  //select options using values
  await page.locator("[name='multiSelection']").selectOption(['black','golden','Red'])

})
