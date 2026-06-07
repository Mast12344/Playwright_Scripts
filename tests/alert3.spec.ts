import test, { expect } from "@playwright/test";
test('Handling prompt',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.waitForTimeout(2000)
    page.on('dialog',async dialog=>{
        console.log(dialog.type())
        console.log(dialog.message())
         await page.waitForTimeout(4000)
         dialog.accept('shahan')//it works for input value and click ok button in dialog
      })
    await page.waitForTimeout(4000)
    await page.getByText('Click for JS Prompt',{exact:true}).click()
    const webtext = await page.locator('#result').textContent()
    console.log(webtext)
      expect (webtext).toContain('You entered')
})
