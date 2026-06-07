import test, { expect } from "@playwright/test";

test('Handling checkbox',async({page})=>{
    await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')
    await page.waitForTimeout(2000)
    //verify check is checked or unchecked
    const checkbox_status:boolean = await page.locator('input#remember').isChecked()
    console.log(checkbox_status)
    //assert check checked or not
    await expect.soft(page.locator('input#remember')).toBeChecked({checked:true})
    //uncheck check
    await  page.locator('input#remember').uncheck()
    await page.waitForTimeout(2000)
    //assert checkbox not be checked
   await expect.soft(page.locator('input#remember')).not.toBeChecked()
  //await expect(page.locator('input#remember')).toBeChecked({checked:false})
  await page.waitForTimeout(2000)

})

test('Check Radio button',async({page})=>{
    await page.goto('https://qa-automation-practice.netlify.app/radiobuttons')
    await page.waitForTimeout(2000)
    //store radio button
    const radiobutton = page.locator('#radio-button3').first()
    //verify radio button true or false
    const radio_status =await radiobutton.isChecked()
    console.log(radio_status)
    await expect.soft(radiobutton).toBeChecked({checked:true})

})

test('Counting checkboxes',async({page})=>{
    await page.goto('https://qa-automation-practice.netlify.app/checkboxes')
    await page.waitForTimeout(2000)
    const allcheckbox =  page.locator('div.form-check')
    //count no of checkboxes
    const countcheck = await allcheckbox.count()
    console.log("No of checkboxes are::"+countcheck)
    for(let i=0;i<countcheck;i++)
    {
            
       const checkbox_name = await allcheckbox.nth(i)
       const status =  await checkbox_name.isChecked()
       const allchectext = await allcheckbox.innerText()
        console.log(allchectext+"    "+status)
    }
await page.waitForTimeout(2000)
})

