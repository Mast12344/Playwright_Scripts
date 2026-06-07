import test, { expect } from "@playwright/test";

test('Handling iframe',async({page})=>{
    await page.goto('https://jqueryui.com/droppable/')
    await page.waitForTimeout(3000)
    //store iframe into one reference
    const frameelement =  page.frameLocator('iframe.demo-frame')
    const source =   frameelement.locator('#draggable')
    const target =  frameelement.locator('#droppable')
    await source.dragTo(target)
    await expect.soft(target).toContainText('Dropped!')
     await page.waitForTimeout(3000)
     //perform action inside Default html page
     await page.getByText('Button').last().click()
     await page.waitForTimeout(3000)

})
test('Check box collections',async({page})=>{
    await page.goto('https://jqueryui.com/checkboxradio/')
    await page.waitForTimeout(2000)
    //store iframe into one reference
    const frameelement = page.frameLocator('iframe.demo-frame')
    //store all check boxes 
    const all_Checkboxes = frameelement.locator("[class='ui-checkboxradio-label ui-corner-all ui-button ui-widget']")
    const count_Checkbox = await all_Checkboxes.count()
    console.log(`No of checkboxes ${count_Checkbox}`)
    for(let i=0;i<=count_Checkbox;i++)
    {
        const eachcheck =  all_Checkboxes.nth(i)
        const status = await eachcheck.isChecked()
        console.log(await eachcheck.textContent()+"    "+status)
        
    }

     
})
