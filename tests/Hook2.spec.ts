import test from "@playwright/test";
test.beforeAll(async()=>{
    console.log("Running in beforeAll")
})
test.afterAll(async()=>{
    console.log("Running in afterAll") 
})
test.beforeEach(async()=>{
     console.log("Running in beforeEach")
})
test.afterEach(async()=>{
     console.log("Running in AfterEach")
})
test('Login test',async()=>{
    console.log('Executing LoginTest')
})
test('Compose Mail',async()=>{
     console.log('Executing ComposeTest')
})
test('Forward Mail',async()=>{
     console.log('Executing ForwardTest')
})
