import { test, expect } from "@playwright/test";
import { PracticeFormPage } from "../../pages/PracticeFormPage";
// import { images } from "../../images/image";

test.beforeEach("test url", async({ page }) => {
    const url = new PracticeFormPage(page)
    await url.gotoFormsURL()
})

test("test header", async({ page }) => {
    const header = new PracticeFormPage(page)
    await header.headerText()
})

test("test title", async({ page }) => {
    const title = new PracticeFormPage(page)
    await title.titleText()
})

test("test name section", async({ page }) => {
    const name = new PracticeFormPage(page)
    await name.nameSection()
})

test("test valid email section", async({ page }) => {
    const email = new PracticeFormPage(page)
    await email.emailPattern()
})

test("test gender male section", async({ page }) => {
    const male = new PracticeFormPage(page)
    await male.genderMaleSection()
})

test("test mobile section", async({ page }) => {
    const mobile = new PracticeFormPage(page)
    await mobile.mobileSection()
})

test("test date of birth section", async({ page }) => {
    const dob = new PracticeFormPage(page)
    await dob.dobSection()
})

// test.only("test subject section", async({ page }) => {
//     const sub = new PracticeFormPage(page)
//     await sub.subjectSection()
// })

test("test hobbies section", async({ page }) => {
    const hobbies = new PracticeFormPage(page)
    await hobbies.hobbiesSection()
})

test("test picture section", async({ page }) => {
    const picture = new PracticeFormPage(page)
    await picture.pictureSection()
})

test("test address section", async({ page }) => {
    const address = new PracticeFormPage(page)
    await address.currentAddressSection()
})

test("test state section", async({ page }) => {
    const state = new PracticeFormPage(page)
    await state.stateCitySection()
})

test("test submit button", async({ page }) => {
    const submit = new PracticeFormPage(page)
    await submit.submitButton()
})

test.only("test form modal", async({ page }) => {
    const form = new PracticeFormPage(page)
    await form.formSection()
})


