import test from "@playwright/test";
test('Validate page title',async({page})=>{
    //navigate url
    await page.goto('http://google.com')
       //suspend tool for 5 sec hard time
    await page.waitForTimeout(5000)
    const Expected_Title = 'google'
    //get title in run time
    const Actual_Title = await page.title()
    //verify actual title equals to expected title
    if(Actual_Title.toUpperCase() === Expected_Title.toUpperCase())//=== is strict equality
    {
        console.log("Title is Equal::"+Expected_Title+"    "+Actual_Title+"   "+"Test Pass")

    }
    else
    {
        console.log("Title is Not Equal::"+Expected_Title+"    "+Actual_Title+"   "+"Test Fail")
    }
})
