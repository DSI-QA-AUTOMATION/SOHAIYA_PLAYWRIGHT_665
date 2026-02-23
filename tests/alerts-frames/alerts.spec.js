import { test, expect } from "@playwright/test";
import {AlertsPage} from '../../pages/AlertsPage';

test.beforeEach("test url", async({ page }) => {
    const url = new AlertsPage(page)
    await url.gotoAlertsPage()
})

test("test alert header", async({ page }) => {
    const header = new AlertsPage(page)
    await header.headerText()
})

test("test alert", async({ page }) => {
    const alert = new AlertsPage(page)
    await alert.alertSection()
})

test("test alert after 5 seconds", async({ page }) => {
    const alert5sec = new AlertsPage(page)
    await alert5sec.alert5secondSection()
})

test("test confirm", async({ page }) => {
    const confirm = new AlertsPage(page)
    await confirm.confirmSection()
})

test.only("test prompt", async({ page }) => {
    const prompt = new AlertsPage(page)
    await prompt.promptSection()
})