// WidgetsPage.js
import { test, expect } from "@playwright/test";

export class WidgetsPage {
    constructor(page) {
        this.page = page
        this.url = "https://demoqa.com/date-picker"
        this.header = page.locator("//div[@class='home-body']")
        this.selectDate = page.locator("//div[contains(text(),'Select Date')]")
        this.datePlaceholder = page.locator("//input[@id='datePickerMonthYearInput']")
        this.datePicker = page.locator("//div[@class='react-datepicker__month-container']")
        this.calendarHeader = page.locator("//h2[normalize-space()='February 2026']")
        this.datePickerMonth = page.locator("//select[@class='react-datepicker__month-select']")
        this.datePickerYear = page.locator("//select[@class='react-datepicker__year-select']")
        this.datePickerDay = page.locator("//div[@aria-label='Choose Friday, January 10th, 2025']")
        this.dateTime = page.locator("//div[contains(text(),'Date And Time')]")
        this.dateTimePlaceholder = page.locator("//input[@id='dateAndTimePickerInput']")
        this.dateTimeDatepicker = page.locator("")
    }

    // async gotoURL(){
    //     await this.page.goto(this.url, { waitUntil: 'domcontentloaded' })
    //     await this.page.waitForLoadState('networkidle')
    // }

    async gotoURL(){
        await this.page.goto(this.url)
}

    async selectDateSection(){
        await expect(this.header).toBeVisible()
        await expect(this.header).toHaveText("Date Picker")
        await expect(this.selectDate).toBeVisible()
        await expect(this.selectDate).toHaveText("Select Date")
        await this.datePlaceholder.click()
        await expect(this.datePicker).toBeVisible()
        await this.page.waitForTimeout(3000)
        await this.datePickerMonth.selectOption("June")
        await this.datePickerYear.selectOption("2025")
        await this.datePickerDay.click()
        const verifyDate = await this.datePlaceholder.inputValue()
        expect(verifyDate).toBe("01/10/2025")
    }

    async dateTimeSection(){
        await expect(this.dateTime).toBeVisible()
        await expect(this.dateTime).toHaveText("Date And Time")
        await this.dateTimePlaceholder.click()
        await expect(this.dateTimeDatepicker).toBeVisible()
    }
}