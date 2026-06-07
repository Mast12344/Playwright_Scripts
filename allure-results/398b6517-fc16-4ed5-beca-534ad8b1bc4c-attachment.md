# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UsingEnv.spec.ts >> Using Environment File
- Location: tests\UsingEnv.spec.ts:3:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1 | import test from "@playwright/test";
  2 | 
  3 | test('Using Environment File',async({page})=>{
> 4 |      await page.goto(process.env.BESE_URL!)
    |                 ^ Error: page.goto: url: expected string, got undefined
  5 |      await page.locator('#txtUsername').fill(process.env.USER_NAME!)
  6 |      await page.locator('#txtPassword').fill(process.env.PASS_WORD!)
  7 |      await page.locator('#btnLogin').click()
  8 | })
```