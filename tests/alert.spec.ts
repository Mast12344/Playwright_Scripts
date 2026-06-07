import test from "@playwright/test";
test('Handling alert',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.waitForTimeout(2000)
    //create dialog listener
    page.on('dialog',async dialog=>{
        //return type of alert
        const alerttype = dialog.type()
        console.log("Type Alert is::"+alerttype)
        //return aler mesage
        const alert_message = dialog.message()
        console.log("Alert Text is::"+alert_message)
        await page.waitForTimeout(4000)
        //click ok button
        dialog.accept()
    })
    await page.waitForTimeout(2000)
    await page.getByText('Click for JS Alert').click()
    await page.waitForTimeout(2000)
    //capture text
    const web_text = await page.locator('#result').textContent()
    console.log(web_text)
    await page.waitForTimeout(3000)
})
