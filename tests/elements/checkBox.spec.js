import { test, expect } from "@playwright/test";

test('has checkbox', async ({page}) => {
    await page.goto('https://demoqa.com/checkbox')

    const checkboxTree = await page.locator('//button[@title="Toggle"]//*[name()="svg"]')
    await expect(checkboxTree).toHaveCount(1)

    await page.click('(//button[@title="Toggle"])[1]')
    await expect(checkboxTree).toHaveCount(4)
    await expect(checkboxTree).toBeVisible()
})

