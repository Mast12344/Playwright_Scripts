import test from "@playwright/test";

test('Counting items in multilistbox',async({page})=>{
    await page.goto('file:///C:/Users/mmast/Downloads/MultiListboxHtmlpage_lyst1778644851761.html')
    const multilistbox = page.locator("select[name='multiSelection']")
    //get all options from listbox
    const alloptions = multilistbox.locator('option')
    const alltextoption = await alloptions.allInnerTexts()
    console.log("No of options  "+alltextoption.length)
    for (const element of alltextoption) {
        console.log(element)

    }

})
