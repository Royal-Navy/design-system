import { ColorNeutral100 } from '@royalnavy/design-tokens'

import { hexToRgb } from '../helpers'
import { expect, test } from '../fixtures'
import selectors from './selectors'

const MAX_RENDERED_OPTIONS = 50

test.describe('Autocomplete, many options', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-autocomplete--many-options&viewMode=story',
      {
        waitUntil: 'domcontentloaded',
      }
    )
    await page.click(selectors.outerWrapper)
  })

  test('renders only the options in view', async ({ page }) => {
    await expect(page.locator(selectors.option).first()).toHaveText('Option 1')

    expect(await page.locator(selectors.option).count()).toBeLessThan(
      MAX_RENDERED_OPTIONS
    )
  })

  test('highlights the first match when the filter still matches many options', async ({
    page,
  }) => {
    await page.fill(selectors.input, '99')

    const firstOption = page.locator(selectors.option).first()

    await expect(firstOption).toHaveText('Option 99')
    await expect(firstOption).toHaveAttribute('aria-setsize', '280')
    await expect(firstOption).toHaveCSS(
      'background-color',
      hexToRgb(ColorNeutral100)
    )
  })

  test('renders every match when the filter matches few options', async ({
    page,
  }) => {
    await page.fill(selectors.input, '999')

    await expect(page.locator(selectors.option)).toHaveCount(19)
  })

  test.describe('when an option far down the list is selected', () => {
    test.beforeEach(async ({ page }) => {
      await page.fill(selectors.input, '7500')
      await expect(page.locator(selectors.option)).toHaveAttribute(
        'aria-selected',
        'true'
      )
      await page.keyboard.press('Enter')
    })

    test('sets the value', async ({ page }) => {
      await expect(page.locator(selectors.input)).toHaveValue('Option 7500')
    })

    test('reopens at the selected option', async ({ page }) => {
      await page.click(selectors.outerWrapper)

      await expect(
        page.getByRole('option', { name: 'Option 7500', exact: true })
      ).toBeInViewport()
    })

    test('scrolls to the next option when ArrowDown is pressed', async ({
      page,
    }) => {
      await page.click(selectors.outerWrapper)
      await page.keyboard.press('ArrowDown')

      await expect(
        page.getByRole('option', { name: 'Option 7501', exact: true })
      ).toBeInViewport()
    })
  })
})
