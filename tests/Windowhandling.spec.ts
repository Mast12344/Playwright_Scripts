// Multiple tabs or windows - "popup" event - page.waitForEvent("popup")

import test from "@playwright/test";

//step by step process to handle multiple tabs/windows using PW:

// 1. Launch the url
// 2. Wait for "popup" event to appear on the page -  page.waitForEvent("popup")
// 3. Identify and click on the element which is responsible for generate of "popup" event on the webpage
// 4. We can store the final result of const newPage = await page.waitForEvent("popup")
// 5. Perform any action on the new tab/window, we must use newPage object
// 6. Come back to main/original page and perform the action by using "page" fixture
test('Multiple Window',async({page})=>{
    //Launch the url
    await page.goto('https://gmail.com')
    await page.waitForTimeout(3000)
    //Wait for "popup" event to appear on the page
    const page1 = page.waitForEvent("popup")
     //Click on help link for generation of "popup" event in parent window
     await page.locator("a[target='_blank']").nth(1).click()
     await page.waitForTimeout(3000)
     // Waiting for the final result of waitForEvent("popup")
     const HelpPage =  await page1
     //click on community in child window
     await HelpPage.locator("a[data-stats-id='accounts:community']").click()
     await page.waitForTimeout(3000)
     console.log('Child window Title is:::'+await HelpPage.title())
     await page.waitForTimeout(3000)
     HelpPage.close();
     //switch to parent
     await page.bringToFront()
        await page.waitForTimeout(3000)
     await page.locator('input#identifierId').fill('pranga2010@gmail.com')
     console.log("Parent window title is::"+await page.title())
     await page.waitForTimeout(3000)
     })

     //Script to handle multiple windows 
test('Handling all Child Windows',async({page})=>{
         await page.goto('https://gmail.com')
        await page.waitForTimeout(2000)
        //handle help window
        const helppromise =  page.waitForEvent('popup')
        //click help link
        await page.locator("a[target='_blank']").nth(1).click()
        const helppage = await helppromise
        //verify title in help page
        const expected ="Google Account Help"
        const Actual = await helppage.title()
        if(Actual.includes(expected))
        {
            console.log("Title is matching::"+expected+"    "+Actual)
        }
        else{
            console.log("Title is Not matching::"+expected+"    "+Actual)
        }
         await page.waitForTimeout(3000)
         helppage.close()
         //handle privacy 
         const privaypromise =  page.waitForEvent('popup')
         //click privacy link
         await page.locator("a[target='_blank']").nth(2).click()
         const privacypage = await privaypromise
         await privacypage.locator("a.MyGDhe").nth(4).click()
          await page.waitForTimeout(2000)
         await page.waitForLoadState()
         console.log("child window title is::"+ await privacypage.title())
          await page.waitForTimeout(2000)
          privacypage.close()
          //handle terms
          const termepromise =  page.waitForEvent('popup')
          await page.locator("a[target='_blank']").nth(3).click()
          await page.waitForTimeout(2000)
          const termpage = await termepromise
           await page.waitForLoadState()
             console.log("child window title is::"+ await termpage.title())
          await page.waitForTimeout(4000)
          termpage.close()
          //handle parent window
          await page.locator('input#identifierId').fill('pranga2010@gmail.com')
          await page.waitForTimeout(2000)
          page.close()


     })
//shot Script for above script and script to handle multiple windows using array and for of loop
     test('Handling multiple windows with for...of loop', async ({ page }) => {
  await page.goto('https://gmail.com');
  
  // Store targets: index of the link and the expected text/title for verification
  const links = [
    { index: 1, name: 'Help' },
    { index: 2, name: 'Privacy' },
    { index: 3, name: 'Terms' }
  ];

  for (const link of links) {
    // Start waiting for popup before clicking
    const popupPromise = page.waitForEvent('popup');
    
    // Click the specific link based on index
    await page.locator("a[target='_blank']").nth(link.index).click();
    
    // Wait for the popup to capture the page object
    const newPage = await popupPromise;
    await newPage.waitForLoadState();

    console.log(`Opened ${link.name} window: ${await newPage.title()}`);

    // Perform window-specific logic if needed
    if (link.name === 'Privacy') {
      await newPage.locator("a.MyGDhe").nth(4).click();
      await newPage.waitForLoadState();
    }

    // Close the child window to return focus to main flow
    await newPage.close();
  }

  // Back to parent window actions
  await page.locator('input#identifierId').fill('example@gmail.com');
  await page.close();
});

