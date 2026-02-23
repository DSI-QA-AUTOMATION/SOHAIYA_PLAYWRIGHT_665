import { test, expect } from "@playwright/test";

export class BasePage {
    constructor(page) {
        this.page = page
        this.url = "https://demoqa.com/"
        this.pageLogo = page.locator("//a[@href='https://demoqa.com']//img")
        this.pageBanner = page.locator("//img[@alt='Selenium Online Training']")
        this.elementsCard = page.locator("//div[@class='home-body']")
        // this.formsCard = "(//div[@class='card mt-4 top-card'])[1]"
    }

    async gotoBasePage(){
        await this.page.goto(this.url)
    }

    async clickLogo(){
        await expect(this.pageLogo).toBeEnabled()
    }

    async isBannerVisible(){
        await expect(this.pageBanner).toBeVisible()
    }

    async isElementsVisible(){
        await expect(this.elementsCard).toBeVisible()
    }
}