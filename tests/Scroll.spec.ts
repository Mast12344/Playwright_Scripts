import test from "@playwright/test";

test('scroll handling',async({page})=>{

    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.getByText('Facebook').last().scrollIntoViewIfNeeded()
})