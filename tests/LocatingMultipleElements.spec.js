import { test, expect } from "@playwright/test";
import { link } from "fs";

test('LocateMultipleElements', async({page}) => {
    await page.goto("https://www.demoblaze.com/index.html")

    // const links = await page.$$('a')

    // for (const link of links)
    // {
    //     const linktext = await link.textContent()
    //     console.log(linktext)
    // }


    // page.waitForSelector("//div[@id='tbodyid']//h4/a/text()", {timeout: 10000})
    const products = await page.$$("//div[@id='tbodyid']//h4/a/text()")

    for (const product of products)
    {
        const productName = await product.textContent()
        console.log(productName)
    }
})