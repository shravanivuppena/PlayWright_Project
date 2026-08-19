import test from "@playwright/test";

test('Validate Get Methods', async({page})=>{
    //launch url
    await page.goto('https://tatacliq.com',{waitUntil:'load'})
    //get title and length of title
    const page_title =await page.title()
    console.log(page_title)
    console.log(page_title.length)
    //get url and length of url
    const str_url =page.url()
    console.log(str_url)
    console.log(str_url.length)

})