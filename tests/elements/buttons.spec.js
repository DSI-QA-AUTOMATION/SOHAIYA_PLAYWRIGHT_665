import { test, expect } from "@playwright/test";
import { ButtonsPage } from "../../pages/ButtonsPage";

test('Test Double Click Button', async({ page }) => {
    const buttons = new ButtonsPage(page)
    await buttons.gotoButtonsPage()
    // await expect(page).toHaveURL("https://demoqa.com/buttons")
    await buttons.doubleClickMe()
    await buttons.msgOnDoubleClick()
})


test('Test Right Click Button', async({ page }) => {
    const buttons = new ButtonsPage(page)
    await buttons.gotoButtonsPage()
    // await expect(page).toHaveURL("https://demoqa.com/buttons")
    await buttons.rightClickMe()
    await buttons.msgOnRightClick()
})


test('Test Click Me Button', async({ page }) => {
    const buttons = new ButtonsPage(page)
    await buttons.gotoButtonsPage()
    // await expect(page).toHaveURL("https://demoqa.com/buttons")
    await buttons.clickMeButton()
    await buttons.msgOnClickMe()
})