import { test, expect } from "@playwright/test";

export class UploadDownloadPage {
    constructor(page) {
        this.page = page
        this.url = "https://demoqa.com/upload-download"
        this.header = page.locator("//h1[normalize-space()='Upload and Download']")
        this.download = page.locator("//a[@id='downloadButton']")
        this.select = page.locator("//label[normalize-space()='Select a file']")
        this.choose = page.locator("//input[@id='uploadFile']")
    }

    async gotoUploadDownloadPage(){
        await this.page.goto(this.url) 
    }

    async headerText(){
        await expect(this.header).toBeVisible()
        await expect(this.header).toHaveText("Upload and Download")
    }

    async downloadFile(){
        const downloadPromise = this.page.waitForEvent("download")
        await expect(this.download).toBeEnabled()
        await this.download.click()
        const downloadStart = await downloadPromise
        return downloadStart
        // await downloadStart.saveAs("../../downloadedFiles")
    }

    async selectText(){
        await expect(this.select).toBeVisible()
        await expect(this.select).toHaveText("Select a file")
    }

    async chooseFile(){
        const choosePromise = this.page.waitForEvent("filechooser")
        await expect(this.choose).toBeEnabled()
        await this.choose.click()
        const chooseStart = await choosePromise
        return chooseStart
        // await downloadStart.saveAs("../../downloadedFiles")
    }
}