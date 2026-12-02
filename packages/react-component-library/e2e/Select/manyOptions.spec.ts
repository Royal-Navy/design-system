import { ColorNeutral100 } from '@royalnavy/design-tokens'

import { hexToRgb } from '../helpers'
import { expect, test } from '../fixtures'
import selectors from './selectors'

const MAX_RENDERED_OPTIONS = 50

test.describe('Select, many options', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-select--many-options&viewMode=story'
    )
    await page.click(selectors.outerWrapper)
  })

  test('renders only the options in view', async ({ page }) => {
    await expect(page.locator(selectors.option).first()).toHaveText('Option 1')

    expect(await page.locator(selectors.option).count()).toBeLessThan(
      MAX_RENDERED_OPTIONS
    )
  })

  test('scrolls to and highlights the last option when End is pressed', async ({
    page,
  }) => {
    await page.keyboard.press('End')

    const lastOption = page.getByRole('option', {
      name: 'Option 10000',
      exact: true,
    })

    await expect(lastOption).toBeInViewport()
    await expect(lastOption).toHaveCSS(
      'background-color',
      hexToRgb(ColorNeutral100)
    )
  })

  test('scrolls back to the highlighted option when navigating by keyboard', async ({
    page,
  }) => {
    await page.keyboard.press('ArrowDown')
    await page.locator(selectors.listBox).evaluate((listBox) => {
      listBox.scrollTo({ top: 200000 })
    })
    await expect(
      page.getByRole('option', { name: 'Option 4550', exact: true })
    ).toBeInViewport()

    await page.keyboard.press('ArrowDown')

    await expect(
      page.getByRole('option', { name: 'Option 2', exact: true })
    ).toBeInViewport()
  })

  test.describe('when an option reached by scrolling is clicked', () => {
    test.beforeEach(async ({ page }) => {
      await page.locator(selectors.listBox).evaluate((listBox) => {
        listBox.scrollTo({ top: 220000 })
      })
      await page
        .getByRole('option', { name: 'Option 5003', exact: true })
        .click()
    })

    test('sets the value', async ({ page }) => {
      await expect(page.locator(selectors.input)).toHaveValue('Option 5003')
    })

    test('reopens at the selected option', async ({ page }) => {
      await page.click(selectors.outerWrapper)

      await expect(
        page.getByRole('option', { name: 'Option 5003', exact: true })
      ).toBeInViewport()
    })
  })
})
