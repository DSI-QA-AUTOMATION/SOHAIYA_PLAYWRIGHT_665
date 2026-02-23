import { test, expect } from "@playwright/test";

export class FramesPage {
    constructor(page) {
        this.page = page
        this.url = "https://demoqa.com/frames"
        this.header = page.locator("//h1[normalize-space()='Frames']")
        this.text = page.locator("//div[contains(text(),'Sample Iframe page There are 2 Iframes in this pag')]")
        this.frame1 = page.frameLocator("//iframe[@id='frame1']")
        this.frame1Text = this.frame1.locator("//h1[@id='sampleHeading']")
        this.frame2 = page.frameLocator("//iframe[@id='frame2']")
        this.frame2Text = this.frame2.locator("//h1[@id='sampleHeading']")
    }

    async gotoFramesPage(){
        await this.page.goto(this.url)
    }

    async headerText(){
        await expect(this.header).toBeVisible()
        await expect(this.header).toHaveText("Frames")
    }

    async pageText(){
        await expect(this.text).toBeVisible()
    }

    async frame1Inspect(){
        // await expect(this.frame1).toBeVisible()
        await expect(this.frame1Text).toBeVisible()
        await expect(this.frame1Text).toHaveText("This is a sample page")
    }

    async frame2Inspect(){
        // await expect(this.frame1).toBeVisible()
        await expect(this.frame2Text).toBeVisible()
        await expect(this.frame2Text).toHaveText("This is a sample page")
    }
}