//const { test, expect } = require('@playwright/test')
import { test, expect } from "@playwright/test";

test('Locators', async ({page}) => {
    await page.goto("https://www.demoblaze.com/")

    // Click on login button - Property
    // await page.locator('id=login2').click()
    await page.locator('id=login2').click()

    // Provide username - CSS
    // await page.locator('#loginusername').fill("dip")
    await page.fill('#loginusername', 'dip')

    // Provide password - CSS
    await page.fill("input[id='loginpassword']", '12345')
    
    // Click on login button - XPath
    await page.click("//button[normalize-space()='Log in']")

    // Verify logout link presence - XPath
    // const logoutlink = await page.locator("(//a[normalize-space()='Log out'])[1]") -- Works fine
    const logoutlink = await page.locator("//a[@id='logout2']")
    await expect(logoutlink).toBeVisible

    await page.close()
})
