import { test, expect } from "@playwright/test";
import { RadioButtonPage } from "../../pages/RadioButtonPage";

test.beforeEach('test radiobutton page', async({ page }) => {
    const url = new RadioButtonPage(page)
    await url.gotoRadioButtonPage()
})

test('test radiobutton header', async({ page }) => {
    const radioButtonHeader = new RadioButtonPage(page)
    await radioButtonHeader.visibleRadioButtonHeader()
})

test('test above radiobutton text', async({ page }) => {
    const aboveText = new RadioButtonPage(page)
    await aboveText.aboveRadioButtonText()
})

test('test yes radiobutton', async({ page }) => {
    const yesButton = new RadioButtonPage(page)
    await yesButton.visibleYesRadioButton()
    await yesButton.enabledYesRadioButton()
})

test('test impressive radiobutton', async({ page }) => {
    const impressiveButton = new RadioButtonPage(page)
    await impressiveButton.visibleImpressiveRadioButton()
    await impressiveButton.enabledImpressiveRadioButton()
})

test('test no radiobutton', async({ page }) => {
    const noButton = new RadioButtonPage(page)
    await noButton.visibleNoRadioButton()
    await noButton.enabledNoRadioButton()
})

// test('test fixed test', async({ page }) => {
//     const buttonFixedTest = new RadioButtonPage(page)
//     await buttonFixedTest.visibleFixedTextMessage()
// })

// test('test upon selection text', async({ page }) => {
//     const buttonSelectionText = new RadioButtonPage(page)
//     await buttonSelectionText.visibleUponSelectionMessage()
// })