import { test, expect } from "@playwright/test";

export class ButtonsPage {
    constructor(page){
        this.page = page
        this.url = "https://demoqa.com/buttons"
        this.doubleClick = page.locator("//button[@id='doubleClickBtn']")
        this.doubleClickMsg = page.locator("//p[@id='doubleClickMessage']")
        this.rightClick = page.locator("//button[@id='rightClickBtn']")
        this.rightClickMsg = page.locator("//p[@id='rightClickMessage']")
        this.clickMe = page.locator("(//button[normalize-space()='Click Me'])[1]")
        this.clickMeMsg = page.locator("//p[@id='dynamicClickMessage']")
    }

    async gotoButtonsPage(){
        await this.page.goto(this.url)
    }

    async doubleClickMe(){
        await expect (this.doubleClick).toBeEnabled()
        await this.doubleClick.dblclick()
    }

    async msgOnDoubleClick(){
        await expect(this.doubleClickMsg).toHaveText("You have done a double click")
    }

    async rightClickMe(){
        await expect (this.rightClick).toBeEnabled()
        await this.rightClick.click({ button : "right" })
    }

    async msgOnRightClick(){
        await expect(this.rightClickMsg).toHaveText("You have done a right click")
    }


    async clickMeButton(){
        await expect (this.clickMe).toBeEnabled()
        await this.clickMe.click()
    }

    async msgOnClickMe(){
        await expect(this.clickMeMsg).toHaveText("You have done a dynamic click")
    }
}