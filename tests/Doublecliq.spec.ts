import test from "@playwright/test"

test('Double click element',async function({page}){
    await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
    await page.waitForTimeout(3000)
    page.on('dialog',async dialog=>{
        console.log("Alert Type is::"+dialog.type())
        console.log(dialog.message())
        await page.waitForTimeout(3000)
        dialog.accept()
    })
    await page.waitForTimeout(3000)
    await page.getByText('Double-Click Me To See Alert').click({clickCount:2})
    await page.waitForTimeout(3000)

})
