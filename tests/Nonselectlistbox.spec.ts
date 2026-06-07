import test from "@playwright/test";
//non select listbox will not have select tag developer may maintain tag like div,ul
test('non select listbox',async({page})=>{
    await page.goto('https://gmail.com')
    await page.waitForTimeout(2000)
    //for non select listbox click listbox to open
    await page.locator('div.VfPpkd-aPP78e').click()
    //get all items from listbox
    const all_Items = await page.locator("//div[@jsname='xl07Ob']/ul/li").allInnerTexts()
    console.log("No of items are::"+all_Items.length)
    //iterae all items
//     for (const element of all_Items) {
//         console.log(element)
//    }
for (const key in all_Items) {
    
      const element = all_Items[key];
    console.log(element+"      each item position   "+key)
    }
})
