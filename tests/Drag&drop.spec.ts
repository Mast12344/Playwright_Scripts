import test, { expect } from "@playwright/test";

test('drag and drop',async({page})=>{
    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html')
    await page.waitForTimeout(3000)
    const source = page.locator('#draggable')
    const target = page.locator('#droppable')
    //darg source to target
    await source.dragTo(target)
    const mesage = await page.getByText('Dropped!').last().textContent()
    console.log(mesage)
    await expect(page.getByText('Dropped!').last()).toBeVisible()
    await page.waitForTimeout(3000)

})

test('darg and drop1',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop')
    await page.waitForTimeout(3000)
    const source = page.locator('#column-a')
    const target = page.locator('#column-b')
    await source.dragTo(target)
    await page.waitForTimeout(3000)

})
