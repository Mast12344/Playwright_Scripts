import test, { expect } from "@playwright/test";

test('Handling calender',async({page})=>{
 const day = "10"
const month = "August"
const year = "1987"
await page.goto('https://www.hyrtutorials.com/p/calendar-practice.html')
await page.waitForTimeout(2000)
await page.locator('ui-datepicker-trigger').click()
const calmonth = page.locator('ui-datepicker-month')
const calyear = page.locator('ui-datepicker-year')
while((await calyear.textContent()!=year)||(await calmonth.textContent()!=month))
    {

await page.locator("ui-icon ui-icon-circle-triangle-w").click()
}
await page.getByText(day, {exact:true}).last().click()
await expect(page.locator("#sixth_date_picker")).toHaveValue('08/10/2000')
const datevalue = await page.locator("#sixth_date_picker").inputValue()
console.log(datevalue)
})
    
