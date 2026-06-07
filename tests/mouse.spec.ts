import test, { expect } from "@playwright/test";

test('Handling mouse hover',async({page})=>{
    await page.goto('https://www.spicejet.com/')
    await page.waitForTimeout(3000)
    //mouse hover to add on
    await page.getByText('Add-ons',{exact:true}).hover()
    await page.waitForTimeout(3000)
    await expect.soft(page.getByTestId('test-id-Extra Seat')).toBeVisible({visible:true})
    await page.waitForTimeout(3000)
})

test('Multiple actions',async({page})=>{
    await page.goto('https://www.ebay.com/')
    await page.waitForTimeout(2000)
    await page.locator("#vl-flyout-nav > ul > li:nth-child(4) > a").hover()
    await page.waitForTimeout(2000)
    await page.getByText('Cameras and photo').first().click()
    console.log(await page.title())
    await page.waitForTimeout(2000)
    //click back button in browser
    await page.goBack()
    await page.waitForTimeout(2000)
    await page.locator("#vl-flyout-nav > ul > li:nth-child(8) > a").hover()
    await page.waitForTimeout(2000)
    await page.getByText('LEGO',{exact:true}).nth(1).click()
     console.log(await page.title())
    await page.waitForTimeout(2000)
    //click back button in browser
    await page.goBack()

})




test('Double click element1',async({page})=>{
    await page.goto('https://qa-practice.netlify.app/double-click')
    await page.waitForTimeout(3000)
    //double eleement
    await page.getByText('Double click me',{exact:true}).dblclick()
    const message = await page.getByText('Congrats, you double clicked!').innerText()
    console.log(message)
    await expect(page.getByText('Congrats, you double clicked!')).toContainText('Congrats')
 await page.waitForTimeout(3000)
})
