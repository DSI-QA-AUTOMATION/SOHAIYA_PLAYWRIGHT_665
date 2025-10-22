import { test, expect } from "@playwright/test";

test('Builtin-Locators', async({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    // page.getByAltText - To locate an element, usually image, by it's text alternative
    const logo = await page.getByAltText("company-branding")
    await expect(logo).toBeVisible()

    // page.getByPlaceholder - To locate an input by placeholder
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    await page.getByRole('button', {type: 'submit'}).click()

    // await expect(await page.getByText('Test 6Test 36 Tester')).toBeVisible()

    const name = await page.locator("//p[@class='oxd-userdropdown-name']").textContent()
    await expect(await page.getByText(name)).toBeVisible()
})