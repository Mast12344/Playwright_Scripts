import test, { expect } from "@playwright/test";
test('Handling listbox',async({page})=>{
    await page.goto('https://qa-practice.netlify.app/dropdowns')
    await page.waitForTimeout(3000)
    //select option in listbox with default value
    await page.locator('select#dropdown-menu').selectOption("India")
    await page.waitForTimeout(3000)
    //select option using value
    await page.locator('select#dropdown-menu').selectOption({value:'Japan'})
    await expect(page.locator('select#dropdown-menu')).toHaveValue('Japan')
     await page.waitForTimeout(3000)
    //select option using label
    await page.locator('select#dropdown-menu').selectOption({label:'Uganda'})
    await page.waitForTimeout(3000)
    //select option using index index starts from 0,1,2,3...
    await page.locator('select#dropdown-menu').selectOption({index:70})
    await page.waitForTimeout(3000)
})


test('Handling listbox1',async({page})=>{
    await page.goto('https://www.ebay.com/')
    await page.waitForTimeout(3000)
    await page.locator('select#gh-cat').selectOption('eBay Motors')
    await page.waitForTimeout(3000)
    await page.locator('select#gh-cat').selectOption({label:'Video Games & Consoles'})
     await page.waitForTimeout(3000)
     await page.locator('select#gh-cat').selectOption({value:'281'})
      await page.waitForTimeout(3000)
      await page.locator('select#gh-cat').selectOption({index:20})
      const option = await page.locator('select#gh-cat').inputValue()
      console.log(option)
      await page.waitForTimeout(3000)

})
