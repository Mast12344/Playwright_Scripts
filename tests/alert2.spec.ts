import test, { expect } from "@playwright/test";
test('Handling confirm',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.waitForTimeout(3000)
    //create dialog listerner
    page.on('dialog',async dialog=>{
        //capture type of alert
        console.log("Type Alert:::"+dialog.type())
        //captrue alert text
        console.log(dialog.message())
        await page.waitForTimeout(3000)
        dialog.dismiss()
    })
    await page.waitForTimeout(3000)
    await page.getByText('Click for JS Confirm',{exact:true}).click()
    const webtext = await page.getByText('You clicked: Cancel').textContent()
    console.log(webtext)
    //assert You clicked: Cancel text is visible or not
     expect(webtext).toBe('You clicked: Cancel')
     await page.waitForTimeout(3000)

})

