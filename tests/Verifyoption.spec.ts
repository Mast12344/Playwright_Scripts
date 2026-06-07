import test from "@playwright/test";

test('Verify Optin in listbox',async({page})=>{
    //store expected option
    //let Expected_Option ='crafts'
    let Expected_Option ='hyderabad'
    let Item_Exist:boolean =false
    await page.goto('https://www.ebay.com/')
    await page.waitForTimeout(3000)
    //store listbox 
    const dropdown = page.locator('select#gh-cat')
    //get all optins fromn listbox
    const alloptions = dropdown.locator('option')
    //get all option text
    const alloptiontext = await alloptions.allTextContents()
    console.log("No of options are::"+alloptiontext.length)
    for (const element of alloptiontext) {
         //await page.waitForTimeout(2000)
        console.log(element)
        if(element.toLowerCase()=== Expected_Option.toLowerCase())
        {
            Item_Exist=true
            break
        }
       
    }
    if(Item_Exist)
    {
        console.log('Item Found in listbox  '+Expected_Option+"   "+"Test Pass")
    }
    else{
        console.log('Item Not Found in listbox  '+Expected_Option+"   "+"Test Fail")
    }

})
