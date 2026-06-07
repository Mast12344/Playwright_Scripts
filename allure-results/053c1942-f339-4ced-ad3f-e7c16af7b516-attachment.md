# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Calender.spec.ts >> Handling calender
- Location: tests\Calender.spec.ts:3:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('ui-datepicker-trigger')

```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test('Handling calender',async({page})=>{
  4  |  const day = "10"
  5  | const month = "August"
  6  | const year = "1987"
  7  | await page.goto('https://www.hyrtutorials.com/p/calendar-practice.html')
  8  | await page.waitForTimeout(2000)
> 9  | await page.locator('ui-datepicker-trigger').click()
     |                                             ^ Error: locator.click: Target page, context or browser has been closed
  10 | const calmonth = page.locator('ui-datepicker-month')
  11 | const calyear = page.locator('ui-datepicker-year')
  12 | while((await calyear.textContent()!=year)||(await calmonth.textContent()!=month))
  13 |     {
  14 | 
  15 | await page.locator("ui-icon ui-icon-circle-triangle-w").click()
  16 | }
  17 | await page.getByText(day, {exact:true}).last().click()
  18 | await expect(page.locator("#sixth_date_picker")).toHaveValue('08/10/2000')
  19 | const datevalue = await page.locator("#sixth_date_picker").inputValue()
  20 | console.log(datevalue)
  21 | })
  22 |     
  23 | 
```