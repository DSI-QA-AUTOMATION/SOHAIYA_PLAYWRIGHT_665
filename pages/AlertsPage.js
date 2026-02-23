import { test, expect } from "@playwright/test";

export class AlertsPage{
    constructor(page){
        this.page = page
        this.url = "https://demoqa.com/alerts"
        this.header = page.locator("//h1[normalize-space()='Alerts']")
        this.alert = page.locator("//span[normalize-space()='Click Button to see alert']")
        this.alertButton = page.locator("//button[@id='alertButton']")
        this.alert5sec = page.locator("//span[normalize-space()='On button click, alert will appear after 5 seconds']")
        this.alert5secButton = page.locator("//button[@id='timerAlertButton']")
        this.confirm = page.locator("//span[normalize-space()='On button click, confirm box will appear']")
        this.confirmButton = page.locator("//button[@id='confirmButton']")
        this.prompt = page.locator("//span[normalize-space()='On button click, prompt box will appear']")
        this.promptButton = page.locator("//button[@id='promtButton']")
        this.confirmMsg = page.locator("(//span[@id='confirmResult'])[1]")
        this.promptMsg = page.locator("(//span[@id='promptResult'])[1]")
    }

    async gotoAlertsPage(){
        await this.page.goto(this.url)
    }

    async headerText(){
        await expect(this.header).toBeVisible()
        await expect(this.header).toHaveText("Alerts")
    }

    async alertSection(){
        await expect(this.alert).toBeVisible()
        await expect(this.alert).toHaveText("Click Button to see alert")
        await expect(this.alertButton).toBeEnabled()
        await this.alertButton.click()
        this.page.on("dialog", async(dialog) => {
            await dialog.accept()
        })
        // await this.alertButton.click()
    }

    async alert5secondSection(){
        await expect(this.alert5sec).toBeVisible()
        await expect(this.alert5sec).toHaveText("On button click, alert will appear after 5 seconds")
        await expect(this.alert5secButton).toBeEnabled()
        // await this.alert5secButton.click()
        this.page.on("dialog", async(dialog) => {
            await dialog.accept()
        })
        await this.alertButton.click()
    }

    async confirmSection(){
        await expect(this.confirm).toBeVisible()
        await expect(this.confirm).toHaveText("On button click, confirm box will appear")
        await expect(this.confirmButton).toBeEnabled()
        // await this.confirmButton.click()
        this.page.on("dialog", async(dialog) => {
            await dialog.accept()
        })
        await this.confirmButton.click()
        // await this.confirmMsg.waitFor({ state : "visible"})
        await expect(this.confirmMsg).toHaveText("You selected Ok")
    }

    async promptSection(){
        await expect(this.prompt).toBeVisible()
        await expect(this.prompt).toHaveText("On button click, prompt box will appear")
        await expect(this.promptButton).toBeEnabled()
        // await this.confirmButton.click()
        this.page.on("dialog", async(dialog) => {
            await expect(dialog.message()).toBe("Please enter your name")
            await dialog.accept("abcd")
        })
        await this.promptButton.click()
        await expect(this.promptMsg).toHaveText("You entered abcd")
    }
}