import { test, expect } from "@playwright/test";

test ('AssertionsTest', async ({page}) => {
    // open app url
    await page.goto('https://demo.nopcommerce.com/register')

    // 1) expect(page).toHaveURL()
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register')

    // expect(page).toHaveTitle()
    await expect(page).toHaveTitle('nopCommerce demo store. Register')

    const logoElement = await page.locator('.header-logo')
    await expect(logoElement).toBeVisible()
})