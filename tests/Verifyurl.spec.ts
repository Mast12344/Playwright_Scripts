import test from "@playwright/test";
test('Validate url Protocol',async function({page}){
    //navigate url
    await page.goto('http://tatacliq.com')
    await page.waitForTimeout(5000)
    const Expected ='https://'
    const Actual = await page.url()
    if (Actual.startsWith(Expected)) {
        console.log(`Url is Secured ${Expected}    ${Actual} Test Pass`)
        
    }
    else
    {
        console.log(`Url is Not Secured ${Expected}    ${Actual} Test Fail`)
    }
})
