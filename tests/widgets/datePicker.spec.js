// datePicker.spec.js
import { test, expect } from "@playwright/test";
import { WidgetsPage } from '../../pages/WidgetsPage';

test("test url", async({ page }) => {
    const widgetsPage = new WidgetsPage(page)
    await widgetsPage.gotoURL()
})

// test("test date picker header", async({ page }) => {
//     const widgetsPage = new WidgetsPage(page)
//     await widgetsPage.selectDateSection()
// })