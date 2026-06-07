//navigate url
//print title along with lenght
import test from "@playwright/test";
////print url along with lenght
test('PageTitle And Url',async function({page}){
    //navigate to url
    await page.goto('http://tatacliq.com',{waitUntil:'load'})
    //print page title
    const strTitle = await page.title()
    console.log(strTitle)
    console.log(strTitle.length)
    const strurl = await page.url()
    console.log(strurl)
    console.log(strurl.length)

})
