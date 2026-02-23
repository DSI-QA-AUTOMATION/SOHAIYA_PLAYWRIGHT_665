import { test, expect } from "@playwright/test";
import { TextBoxPage } from "../../pages/TextBoxPage";

test.beforeEach('test textboxpage', async({ page }) => {
    const textbox = new TextBoxPage(page)
    await textbox.gotoBasePage()  
})

test('test header', async({ page }) => {
    const header = new TextBoxPage(page)
    await header.visibleTextBoxHeader()
})

test('test fullname', async({ page }) => {
    const fullname = new TextBoxPage(page)
    await fullname.fullNamePart()
})

test('test email', async({ page }) => {
    const email = new TextBoxPage(page)
    await email.emailPart()
})

test('test current address', async({ page }) => {
    const currentAddress = new TextBoxPage(page)
    await currentAddress.currentAddressPart() 
})


test('test permanent address', async({ page }) => {
    const permanentAddress = new TextBoxPage(page)
    await permanentAddress.permanentAddressPart() 
})

test('test submit button', async({ page }) => {
    const submit = new TextBoxPage(page)
    await submit.visibleSubmitButton() 
})

test('test result', async({ page }) => {
    const result = new TextBoxPage(page)
    await result.resultPart() 
})