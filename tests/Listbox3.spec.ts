import test from "@playwright/test";

test('Counting Options',async({page})=>{
    await page.goto('https://www.ebay.com/')
    await page.waitForTimeout(3000)
    //store listbox into one varibale
    const dropdown = page.locator('select#gh-cat')
    //get all optionf from listbox
    const alloptions = dropdown.locator('option')
       //get all options text from listbox
    const alloptionstext = await alloptions.allInnerTexts()
    console.log("No of options in listbox   "+alloptionstext.length)
    for (const each of alloptionstext) {
        console.log(each)
    }
 await page.waitForTimeout(3000)
})
