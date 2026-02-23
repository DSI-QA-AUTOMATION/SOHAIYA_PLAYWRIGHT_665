import { test, expect } from "@playwright/test";
import { UploadDownloadPage } from "../../pages/UploadDownloadPage";

test.beforeEach("Go to the url", async({page}) => {
    const url = new UploadDownloadPage(page)
    await url.gotoUploadDownloadPage()
})

test("test header text", async({page}) => {
    const header = new UploadDownloadPage(page)
    await header.headerText()
})

test("test file download", async({page}) => {
    const download = new UploadDownloadPage(page)
    await download.downloadFile()
})

test("test select file text", async({page}) => {
    const select = new UploadDownloadPage(page)
    await select.selectText()
})

test("test choose file ", async({page}) => {
    const choose = new UploadDownloadPage(page)
    await choose.chooseFile()
})