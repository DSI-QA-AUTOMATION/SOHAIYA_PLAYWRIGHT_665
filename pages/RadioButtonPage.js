import { test, expect } from "@playwright/test";

export class RadioButtonPage{
    constructor(page){
        this.page = page
        this.url = "https://demoqa.com/radio-button"
        this.radioButtonHeader = page.locator("//h1[normalize-space()='Radio Button']")
        this.aboveButtonText = page.locator("//div[@class='mb-3']")
        this.yesRadioButton = page.locator("//input[@id='yesRadio']")
        this.yesText = page.locator("//label[normalize-space()='Yes']")
        this.impressiveRadioButton = page.locator("(//input[@id='impressiveRadio'])[1]")
        this.impressiveText = page.locator("//label[normalize-space()='Impressive']")
        this.noRadioButton = page.locator("//input[@id='noRadio']")
        this.noText = page.locator("//label[normalize-space()='No']")
        // this.fixedText = page.locator("//p[@class='mt-3']")
        this.uponSelectionText = page.locator("//p[@class='mt-3']")
    }


    async gotoRadioButtonPage(){
        await this.page.goto(this.url)
    }

    async visibleRadioButtonHeader(){
        await expect(this.radioButtonHeader).toBeVisible()
    }

    async aboveRadioButtonText(){
        await expect(this.aboveButtonText).toBeVisible()
    }


    // YES RADIO BUTTON

    async visibleYesRadioButton(){
        await expect(this.yesRadioButton).toBeVisible()
    }

    async enabledYesRadioButton(){
        await expect(this.yesRadioButton).toBeEnabled()
        await this.yesText.check()
        await expect(this.uponSelectionText).toHaveText("You have selected Yes")
        // await expect(this.uponSelectionText).toHaveText("Yes")
    }


    // IMPRESSIVE RADIO BUTTON

    async visibleImpressiveRadioButton(){
        await expect(this.impressiveRadioButton).toBeVisible()
    }

    async enabledImpressiveRadioButton(){
        await expect(this.impressiveRadioButton).toBeEnabled()
        await this.impressiveText.check()
        await expect(this.uponSelectionText).toHaveText("You have selected Impressive")
    }



    // NO RADIO BUTTON

    async visibleNoRadioButton(){
        await expect(this.noRadioButton).toBeVisible()
    }

    async enabledNoRadioButton(){
        await expect(this.noRadioButton).not.toBeEnabled()
    }


    // FIXED TEXT MESSAGE

    // async visibleFixedTextMessage(){
    //     await expect(this.fixedText).toBeVisible()
    // }


    // UPON SELECTION MESSAGE

    // async visibleUponSelectionMessage(){
    //     await expect(this.uponSelectionText).toBeVisible()
    // }

}