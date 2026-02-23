import { expect } from "@playwright/test"
import { BasePage } from "./base/BasePage"

export class TextBoxPage extends BasePage{
    constructor(page) {
        super(page)
        this.page = page
        this.url = "https://demoqa.com/text-box"
        // this.sideBar = page.locator("//div[contains(@class,'left-pannel')]")
        this.textBoxHeader = page.locator("//h1[normalize-space()='Text Box']")
        this.fullNameText = page.locator("//label[@id='userName-label']")
        this.emailText = page.locator("//label[@id='userEmail-label']")
        this.currentAdressText = page.locator("//label[@id='currentAddress-label']")
        this.permanentAddressText = page.locator("//label[@id='permanentAddress-label']")
        this.fullNameTextBox = page.locator("//input[@id='userName']")
        this.emailTextBox = page.locator("//input[@id='userEmail']")
        this.currentAdressTextBox = page.locator("//textarea[@id='currentAddress']")
        this.permanentAddressTextBox = page.locator("//textarea[@id='permanentAddress']")
        this.submit = page.locator("//button[@id='submit']")
        this.resultBox = page.locator("//div[@class='border col-md-12 col-sm-12']")
        this.resultName = page.locator("//p[@id='name']")
        this.resultEmail = page.locator("//p[@id='email']")
        this.resultCurrentAddress = page.locator("//p[@id='currentAddress']")
        this.resultPermanentAddress = page.locator("//p[@id='permanentAddress']")
    }

    async gotoTextBoxPage(){
        await this.page.goto(this.url)
    }

    // async isFullNameText(){
    //     await this.page.locator(this.fullNameText).isVisible()
    // }

    // SIDEBAR TEST
    // async visibleSideBar(){
    //     await expect(this.sideBar).toBeVisible()
    // }

    // TEXTBOX HEADER TEST
    async visibleTextBoxHeader(){
        await expect(this.textBoxHeader).toBeVisible()
    }

    // FULLNAME TEST

    async fullNamePart(){
        await expect(this.fullNameText).toBeVisible()
        await expect(this.fullNameTextBox).toBeEnabled()
        await expect(this.fullNameTextBox).toBeEditable()
        await expect(this.fullNameTextBox).toBeEmpty()
        // await this.fullNameTextBox.fill("abcd")
        // await expect(this.resultName).toHaveText("Name:abcd")
    }

    // EMAIL TEST
    async emailPart(){
        await expect(this.emailText).toBeVisible()
        await expect(this.emailTextBox).toBeEnabled()
        await expect(this.emailTextBox).toBeEditable()
        await expect(this.emailTextBox).toBeEmpty()
        // await expect(this.resultEmail).toHaveText("Email:abcd@example.com")
    }

    // CURRENT ADDRESS TEST
    async currentAddressPart(){
        await expect(this.currentAdressText).toBeVisible()
        await expect(this.currentAdressTextBox).toBeEnabled()
        await expect(this.currentAdressTextBox).toBeEditable()
        await expect(this.currentAdressTextBox).toBeEmpty()
        // await expect(this.resultCurrentAddress).toHaveText("Current Address :abcd")
    }

    // PERMANENT ADDRESS TEST
    async permanentAddressPart(){
        await expect(this.permanentAddressText).toBeVisible()
        await expect(this.permanentAddressTextBox).toBeEnabled()
        await expect(this.permanentAddressTextBox).toBeEditable()
        await expect(this.permanentAddressTextBox).toBeEmpty()
        // await expect(this.resultPermanentAddress).toHaveText("Permananet Address :abcd")
    }

    // SUBMIT BUTTON
    async visibleSubmitButton(){
        await expect(this.submit).toBeVisible()
        await expect(this.submit).toBeEnabled()
        // await expect(this.submit).toBeClickable()
        // await this.submit.click()
    }

    async resultPart(){
        await this.fullNameTextBox.fill("abcd")
        await this.emailTextBox.fill("abcd@example.com")
        await this.currentAdressTextBox.fill("abcd")
        await this.permanentAddressTextBox.fill("abcd")
        await this.submit.click()
        // await expect(this.resultBox).toBeVisible()
        await expect(this.resultName).toHaveText("Name:abcd")
        await expect(this.resultEmail).toHaveText("Email:abcd@example.com")
        await expect(this.resultCurrentAddress).toHaveText("Current Address :abcd")
        await expect(this.resultPermanentAddress).toHaveText("Permananet Address :abcd")
    }

    // async enabledSubmitButton(){
    //     await expect(this.submit).toBeEnabled()
    // }

    // async clickableSubmitButton(){
    //     await expect(this.submit).toBeClickable()
    // }
    
}