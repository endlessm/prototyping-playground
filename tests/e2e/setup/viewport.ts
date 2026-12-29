// Driving Viewport size the way a person does, shared by the viewport-size
// scenarios: the top bar's button and its panel, and the size in the address.
import type { Page } from 'playwright'

export const viewportOf = (url: string) =>
  new URL(url).searchParams.get('viewport')
export const artifactOf = (url: string) =>
  new URL(url).pathname.split('/artifacts/')[1]

export const trigger = (page: Page) =>
  page.getByRole('button', { name: /^Viewport size/ })
export const panel = (page: Page) =>
  page.getByRole('dialog', { name: 'Viewport size' })
export const choice = (page: Page, name: string) =>
  panel(page).getByRole('button', { name: new RegExp(`^${name}\\b`) })
export const field = (page: Page, name: 'Width' | 'Height') =>
  panel(page).getByRole('textbox', { name })
// The × beside the size, not the panel's choice of the same name, which can
// still be fading out.
export const fitButton = (page: Page) =>
  page
    .getByRole('button', { name: 'Fit to window', exact: true })
    .and(page.locator(':not([data-viewport-choice])'))
export const label = (page: Page) => trigger(page).innerText()

/** Opens the panel and picks a choice by its name. */
export async function choose(page: Page, name: string) {
  await trigger(page).click()
  await choice(page, name).click()
}
