import { test, expect } from "@playwright/test";

export class LinksPage{
    constructor(page, context){
        this.page = page
        this.context = context
        this.url = "https://demoqa.com/links"
        this.home = page.locator("//a[@id='simpleLink']")
        this.homehuSOF = page.locator("//a[@id='dynamicLink']")
        this.created = page.locator("//a[@id='created']")
        this.createdLinkMsg = page.locator("//p[@id='linkResponse']")
        this.noContent = page.locator("//a[@id='no-content']")
        this.noContentLinkMsg = page.locator("//p[@id='linkResponse']")
        this.moved = page.locator("//a[@id='moved']")
        this.movedLinkMsg = page.locator("//p[@id='linkResponse']")
        this.badRequest = page.locator("//a[@id='bad-request']")
        this.badRequestLinkMsg = page.locator("//p[@id='linkResponse']")
        this.unauthorized = page.locator("//a[@id='unauthorized']")
        this.unauthorizedLinkMsg = page.locator("//p[@id='linkResponse']")
        this.forbidden = page.locator("//a[@id='forbidden']")
        this.forbiddenLinkMsg = page.locator("//p[@id='linkResponse']")
        this.notFound = page.locator("//a[@id='invalid-url']")
        this.notFoundLinkMsg = page.locator("//p[@id='linkResponse']")
    }


    async gotoLinksPage(){
        await this.page.goto(this.url)
    }

    async homeLink(){
        await expect(this.home).toBeEnabled()
        const homePromise = this.context.waitForEvent("page") 
        await this.home.click()
        const newHomePage = await homePromise
        await newHomePage.waitForLoadState()
        return newHomePage
    }

    async homehuSOFLink(){
        await expect(this.homehuSOF).toBeEnabled()
        const homehuSOFPromise = this.context.waitForEvent("page")
        await this.homehuSOF.click()
        const newHomehuSOFPage = await homehuSOFPromise
        await newHomehuSOFPage.waitForLoadState()
        return newHomehuSOFPage
    }

    async createdLink(){
        await this.created.click()
        await expect(this.createdLinkMsg).toBeVisible()
        await expect(this.createdLinkMsg).toHaveText("Link has responded with staus 201 and status text Created")
    }

    async noContentLink(){
        await this.noContent.click()
        await expect(this.noContentLinkMsg).toBeVisible()
        await expect(this.noContentLinkMsg).toHaveText("Link has responded with staus 204 and status text No Content")
    }

    async movedLink(){
        await this.moved.click()
        await expect(this.movedLinkMsg).toBeVisible()
        await expect(this.movedLinkMsg).toHaveText("Link has responded with staus 301 and status text Moved Permanently")
    }

    async badRequestLink(){
        await this.badRequest.click()
        await expect(this.badRequestLinkMsg).toBeVisible()
        await expect(this.badRequestLinkMsg).toHaveText("Link has responded with staus 400 and status text Bad Request")
    }

    async unauthorizedLink(){
        await this.unauthorized.click()
        await expect(this.unauthorizedLinkMsg).toBeVisible()
        await expect(this.unauthorizedLinkMsg).toHaveText("Link has responded with staus 401 and status text Unauthorized")
    }

    async forbiddenLink(){
        await this.forbidden.click()
        await expect(this.forbiddenLinkMsg).toBeVisible()
        await expect(this.forbiddenLinkMsg).toHaveText("Link has responded with staus 403 and status text Forbidden")
    }

    async notFoundLink(){
        await this.notFound.click()
        await expect(this.notFoundLinkMsg).toBeVisible()
        await expect(this.notFoundLinkMsg).toHaveText("Link has responded with staus 404 and status text Not Found")
    }
}