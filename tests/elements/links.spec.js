import { test, expect } from "@playwright/test";
import { LinksPage } from "../../pages/LinksPage";

test('Test Home Link', async({ page, context }) => {
    const linkspage = new LinksPage(page, context)
    await linkspage.gotoLinksPage()
    await linkspage.homeLink()
})

test('Test HomehuSOF Link', async({ page, context }) => {
    const linkspage = new LinksPage(page, context)
    await linkspage.gotoLinksPage()
    await linkspage.homehuSOFLink()
})

test('Test Created Link', async({ page }) => {
    const linkspage = new LinksPage(page)
    await linkspage.gotoLinksPage()
    await linkspage.createdLink()
})

test('Test No Content Link', async({ page }) => {
    const linkspage = new LinksPage(page)
    await linkspage.gotoLinksPage()
    await linkspage.noContentLink()
})

test('Test Moved Link', async({ page }) => {
    const linkspage = new LinksPage(page)
    await linkspage.gotoLinksPage()
    await linkspage.movedLink()
})

test('Test Bad Request Link', async({ page }) => {
    const linkspage = new LinksPage(page)
    await linkspage.gotoLinksPage()
    await linkspage.badRequestLink()
})

test('Test Unauthorized Link', async({ page }) => {
    const linkspage = new LinksPage(page)
    await linkspage.gotoLinksPage()
    await linkspage.unauthorizedLink()
})

test('Test Forbidden Link', async({ page }) => {
    const linkspage = new LinksPage(page)
    await linkspage.gotoLinksPage()
    await linkspage.forbiddenLink()
})

test('Test Not Found Link', async({ page }) => {
    const linkspage = new LinksPage(page)
    await linkspage.gotoLinksPage()
    await linkspage.notFoundLink()
})