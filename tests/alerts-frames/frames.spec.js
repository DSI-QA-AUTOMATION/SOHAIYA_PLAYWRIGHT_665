import { test, expect } from "@playwright/test";
import { FramesPage } from "../../pages/FramesPage";

test.beforeEach("test url", async({ page }) => {
    const url = new FramesPage(page)
    await url.gotoFramesPage()
})

test("test header", async({ page }) => {
    const header = new FramesPage(page)
    await header.headerText()
})

test("test text", async({ page }) => {
    const text = new FramesPage(page)
    await text.pageText()
})

test("test frame 1", async({ page }) => {
    const frame1 = new FramesPage(page)
    await frame1.frame1Inspect()
})

test("test frame 2", async({ page }) => {
    const frame2 = new FramesPage(page)
    await frame2.frame2Inspect()
})

