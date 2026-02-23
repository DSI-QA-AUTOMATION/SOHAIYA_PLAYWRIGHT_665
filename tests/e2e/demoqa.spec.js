import { test, expect } from "@playwright/test";
import { BasePage } from "../../pages/base/BasePage";

test('test basepage', async({ page }) => {
    const base = new BasePage(page)
    await base.gotoBasePage()
    await base.isBannerVisible()
    await base.isElementsVisible()
    // await expect(base.elementsCard).toBeTruthy()
    // console.log("Banner is visible : ");
    
})