import test from "@playwright/test";

test('Handling right click',async({page})=>{
    await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
    await page.waitForTimeout(3000)
    const rightclicckElement = page.getByText('right click me')
    //mouse hover to it
    await rightclicckElement.hover()
     await page.waitForTimeout(3000)
     //right click on it
     await rightclicckElement.click({button:'right'})
     await page.waitForTimeout(3000)
     page.on('dialog',async dialog =>{
        console.log('Alert type is::'+dialog.type())
        console.log(dialog.message())
        await page.waitForTimeout(3000)
        dialog.accept()
     })
     await page.getByText('Quit').last().click()
})
