import { test, expect } from "@playwright/test";
// import { image } from "../../images/image";


export class PracticeFormPage {
    constructor(page) {
        this.page = page
        this.url = "https://demoqa.com/automation-practice-form"
        this.header = page.locator("//h1[normalize-space()='Practice Form']")
        this.title = page.locator("//h5[normalize-space()='Student Registration Form']")
        this.name = page.locator("//label[@id='userName-label']")
        this.firstName = page.locator("//input[@id='firstName']")
        this.lastName = page.locator("//input[@id='lastName']")
        this.email = page.locator("//label[@id='userEmail-label']")
        this.emailPlaceholder = page.locator("//input[@id='userEmail']")
        this.gender = page.locator("//div[normalize-space()='Gender']")
        this.male = page.locator("//label[normalize-space()='Male']")
        this.maleRadioButton = page.locator("//input[@id='gender-radio-1']")
        this.female = page.locator("//label[normalize-space()='Female']")
        this.femaleRadioButton = page.locator("//input[@id='gender-radio-2']")
        this.other = page.locator("//label[normalize-space()='Other']")
        this.otherRadioButton = page.locator("//input[@id='gender-radio-3']")
        this.mobile = page.locator("//label[@id='userNumber-label']")
        this.mobilePlaceholder = page.locator("//input[@id='userNumber']")
        this.dob = page.locator("//label[@id='dateOfBirth-label']")
        this.dobPlaceholder = page.locator("(//input[@id='dateOfBirthInput'])[1]")
        this.dobDatePicker = page.locator("//div[@class='react-datepicker__month-container']")
        this.datePickerMonth = page.locator("//select[@class='react-datepicker__month-select']")
        this.datePickerDay = page.locator("//div[@aria-label='Choose Tuesday, June 10th, 2025']")
        this.datePickerYear = page.locator("//select[@class='react-datepicker__year-select']")
        this.subject = page.locator("//div[@id='subjectsWrapper']//label[@id='subjects-label']")
        this.subjectPlaceholder = page.locator("//div[@id='subjectsContainer']")
        this.subjectSuggestions = page.locator("//div[@class='subjects-auto-complete__control css-yk16xz-control']")
        this.subjectSelect = page.locator(".subjects-auto-complete__option")
        this.hobbies = page.locator("//div[@id='hobbiesWrapper']//label[@id='subjects-label']")
        this.sports = page.locator("//label[normalize-space()='Sports']")
        this.sportsCheckbox = page.locator("//input[@id='hobbies-checkbox-1']")
        this.reading = page.locator("//label[normalize-space()='Reading']")
        this.readingCheckbox = page.locator("//input[@id='hobbies-checkbox-2']")
        this.music = page.locator("//label[normalize-space()='Music']")
        this.musicCheckbox = page.locator("//input[@id='hobbies-checkbox-3']")
        this.picture = page.locator("//label[normalize-space()='Picture']")
        this.selectPicture = page.locator("//label[normalize-space()='Select picture']")
        this.chooseButton = page.locator("//input[@id='uploadPicture']")
        this.currentAddress = page.locator("//label[@id='currentAddress-label']")
        this.addressPlaceholder = page.locator("//textarea[@id='currentAddress']")
        this.stateCity = page.locator("//label[@id='stateCity-label']")
        this.statePlaceholder = page.locator("//div[@id='state']")
        this.stateSuggestions = page.locator("div[class*='option']")
        this.validateState = page.locator("//div[@class=' css-1uccc91-singleValue']")
        this.cityPlaceholder = page.locator("//div[@id='city']")
        this.citySueggestions = page.locator("[class*='option']")
        this.validateCity = page.locator("//div[contains(text(),'Delhi')]")
        this.submit = page.locator("//button[@id='submit']")
        // Form Modal
        this.formModal = page.locator("//div[@class='modal-content']")
    }

    async gotoFormsURL(){
        await this.page.goto(this.url)
    }

    async headerText(){
        await expect(this.header).toBeVisible()
        await expect(this.header).toHaveText("Practice Form")
    }

    async titleText(){
        await expect(this.title).toBeVisible()
        await expect(this.title).toHaveText("Student Registration Form")
    }

    async nameSection(){
        await expect(this.name).toBeVisible()
        await expect(this.name).toHaveText("Name")
        await expect(this.firstName).toBeEnabled()
        await expect(this.firstName).toBeEmpty()
        await expect(this.firstName).toBeEditable()
        await this.firstName.fill("abcd")
    }

    async emailPattern(){
        const pattern = await this.emailPlaceholder.getAttribute("pattern")
        await expect(pattern).toBe("^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$")
        await this.emailPlaceholder.fill("abcd@example.com")
        // await expect(this.emailPlaceholder).toBeTruthy()
        await this.submit.click()
        const isValid = await this.emailPlaceholder.evaluate(el => el.checkValidity())
        expect(isValid).toBe(true)
        await this.emailPlaceholder.fill("abcd.com")
        // await expect(this.emailPlaceholder).toBeTruthy()
        await this.submit.click()
        const isInvalid = await this.emailPlaceholder.evaluate(el => el.checkValidity())
        expect(isInvalid).not.toBe(true)
    }

    async genderMaleSection(){
        await expect(this.gender).toBeVisible()
        await expect(this.gender).toHaveText("Gender")
        // Male
        await expect(this.male).toBeVisible()
        await expect(this.male).toHaveText("Male")
        await expect(this.maleRadioButton).toBeVisible()
        await expect(this.maleRadioButton).toBeEnabled()
        await this.male.click()
        await expect(this.male).toBeChecked()
        // Female
        await expect(this.female).toBeVisible()
        await expect(this.female).toHaveText("Female")
        await expect(this.femaleRadioButton).toBeVisible()
        await expect(this.femaleRadioButton).toBeEnabled()
        await this.female.click()
        await expect(this.female).toBeChecked()
        await expect(this.male).not.toBeChecked()
        // Other
        await expect(this.other).toBeVisible()
        await expect(this.other).toHaveText("Other")
        await expect(this.otherRadioButton).toBeVisible()
        await expect(this.otherRadioButton).toBeEnabled()
        await this.other.click()
        await expect(this.other).toBeChecked()
        await expect(this.female).not.toBeChecked()
    }

    async mobileSection(){
        await expect(this.mobile).toBeVisible()
        await expect(this.mobile).toHaveText("Mobile(10 Digits)")
        await expect(this.mobilePlaceholder).toBeVisible()
        await expect(this.mobilePlaceholder).toBeEnabled()
        await expect(this.mobilePlaceholder).toBeEmpty()
        await expect(this.mobilePlaceholder).toBeEditable()
        // Input - Letters and Numbers
        await this.mobilePlaceholder.fill("abcd1234")
        await this.submit.click()
        const mixedInput = await this.mobilePlaceholder.evaluate(el => el.checkValidity())
        expect(mixedInput).toBe(false)
        // Input - Only Numbers
        await this.mobilePlaceholder.fill("1234567890112")
        await this.submit.click()
        const longInput = await this.mobilePlaceholder.inputValue()
        expect(longInput).toHaveLength(10)
        expect(longInput).toBe("1234567890")
        // Input - Only Numbers + 10 digits
        await this.mobilePlaceholder.fill("0123456789")
        await this.submit.click()
        const correctInput = await this.mobilePlaceholder.evaluate(el => el.checkValidity())
        expect(correctInput).toBe(true)
    }

    async dobSection(){
        await expect(this.dob).toBeVisible()
        await expect(this.dob).toHaveText("Date of Birth")
        await this.dobPlaceholder.click()
        await expect(this.dobDatePicker).toBeVisible()
        // await this.dobPlaceholder.fill("10 Jun 2025")
        await this.datePickerMonth.selectOption("June")
        await this.datePickerYear.selectOption("2025")
        await this.datePickerDay.click()
        // await expect(this.dobPlaceholder).toBe("10 Jun 2025")
        const verifyDate = await this.dobPlaceholder.inputValue()
        expect(verifyDate).toBe("10 Jun 2025")
        // await this.page.waitForTimeout(3000)
    }

    // async subjectSection(){
    //     await expect(this.subject).toBeVisible()
    //     await expect(this.subject).toHaveText("Subjects")
    //     await expect(this.subjectPlaceholder).toBeEnabled()
    //     await expect(this.subjectPlaceholder).toBeEmpty()
    //     await this.subjectPlaceholder.type("g")
    //     await expect(this.subjectSuggestions).toBeVisible()
    //     await this.subjectSelect.filter({ hasText : "English" }).click()
    //     // await this.page.waitForTimeout(3000)
    // }

    async hobbiesSection(){
        //Sports
        await expect(this.hobbies).toBeVisible()
        await expect(this.hobbies).toHaveText("Hobbies")
        await expect(this.sportsCheckbox).toBeVisible()
        await expect(this.sportsCheckbox).toBeEnabled()
        await expect(this.sports).toBeVisible()
        await expect(this.sports).toHaveText("Sports")
        await this.sports.click()
        await this.page.waitForTimeout(3000)
        // Reading
        await expect(this.readingCheckbox).toBeVisible()
        await expect(this.readingCheckbox).toBeEnabled()
        await expect(this.reading).toBeVisible()
        await expect(this.reading).toHaveText("Reading")
        await this.reading.click()
        await this.page.waitForTimeout(3000)
        //Music
        await expect(this.musicCheckbox).toBeVisible()
        await expect(this.musicCheckbox).toBeEnabled()
        await expect(this.music).toBeVisible()
        await expect(this.music).toHaveText("Music")
        await this.music.click()
        await expect(this.music).toBeChecked()
        await this.music.click()
        await expect(this.music).not.toBeChecked()
        await this.page.waitForTimeout(3000)
    }

    // async pictureSection(){
    //     await expect(this.picture).toBeVisible()
    //     await expect(this.picture).toHaveText("Picture")
    //     await expect(this.selectPicture).toBeVisible()
    //     await expect(this.selectPicture).toHaveText("Select picture")
    //     // Upload picture
    //     const choosePromise = this.page.waitForEvent("filechooser")
    //     await expect(this.chooseButton).toBeEnabled()
    //     await this.chooseButton.click()
    //     const chooseStart = await choosePromise
    //     await chooseStart.setFiles("C:\Users\Sohaiya Islam\Desktop\playwright\images\image")
    //     // return chooseStart
    // }

    async currentAddressSection(){
        await expect(this.currentAddress).toBeVisible()
        await expect(this.currentAddress).toHaveText("Current Address")
        await expect(this.addressPlaceholder).toBeEnabled()
        await expect(this.addressPlaceholder).toBeEditable()
        await expect(this.addressPlaceholder).toBeEmpty()
        await this.addressPlaceholder.fill("abcd")
        // await this.page.waitForTimeout(3000)
    }

    async stateCitySection(){
        await expect(this.stateCity).toBeVisible()
        await expect(this.stateCity).toHaveText("State and City")
        await expect(this.statePlaceholder).toBeEnabled()
        // await expect(this.cityPlaceholder).not.toBeEnabled()
        // Select State
        await this.statePlaceholder.click()
        await this.stateSuggestions.filter({ hasText : "NCR" }).click()
        expect(this.validateState).toHaveText("NCR")
        // Select City
        await this.cityPlaceholder.click()
        await this.citySueggestions.filter({ hasText : "Delhi" }).click()
        expect(this.validateCity).toHaveText("Delhi")
        // await this.page.waitForTimeout(3000)
    }

    async submitButton(){
        await expect(this.submit).toBeVisible()
        await expect(this.submit).toBeEnabled()
    }

    async formSection(){
        await this.firstName.fill("abcd")
        await this.lastName.fill("abcd")
        await this.emailPlaceholder.fill("abcd@example.com")
        await this.mobilePlaceholder.fill("123456789")
        await this.datePickerMonth.selectOption("June")
        await this.datePickerYear.selectOption("2025")
        await this.datePickerDay.click()
        await this.subjectPlaceholder.type("g")
        await expect(this.subjectSuggestions).toBeVisible()
        await this.subjectSelect.filter({ hasText : "English" }).click()
        await this.music.click()
        await this.addressPlaceholder("abcd")
        await this.statePlaceholder.click()
        await this.stateSuggestions.filter({ hasText : "NCR" }).click()
        // expect(this.validateState).toHaveText("NCR")
        await this.cityPlaceholder.click()
        await this.citySueggestions.filter({ hasText : "Delhi" }).click()
        // expect(this.validateCity).toHaveText("Delhi")
        await this.submit.click()
        await expect(this.formModal).toBeVisible()
    }
}

