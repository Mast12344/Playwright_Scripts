import test, { expect } from "@playwright/test";

test('Count No of options',async({page})=>{
    await page.goto('https://qa-practice.netlify.app/dropdowns')
    await page.waitForTimeout(2000)
    const dropdown = page.locator('select#dropdown-menu')
    //get all options from listbox
    const alloptions =  dropdown.locator('option')
    //count all option in listbox
    const countoptions =await alloptions.count()
    //const options:any = await alloptions.count()-1
    console.log("No of options are  "+countoptions)
    //await expect(dropdown).toHaveCount(247)
    //get all options text 
    const alloptionText = await alloptions.allInnerTexts()
    //iterate all options
    for (const element of alloptionText) {

        console.log(element.trim())
    }

})
