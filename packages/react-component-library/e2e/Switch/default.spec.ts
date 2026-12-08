import { expect, test } from '../fixtures'
import selectors from './selectors'

test.describe('Switch', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-switch--status-variants&viewMode=story'
    )
    await page.waitForSelector(selectors.radio('1'))
  })

  test('focuses the selected option with a single tab stop', async ({
    page,
  }) => {
    await page.keyboard.press('Tab')
    await expect(page.locator(selectors.radio('2'))).toBeFocused()

    await page.keyboard.press('Tab')
    await expect(page.locator(selectors.radio('3'))).not.toBeFocused()
  })

  test('selects options with the arrow keys', async ({ page }) => {
    await page.keyboard.press('Tab')
    await page.keyboard.press('ArrowRight')

    await expect(page.locator(selectors.radio('3'))).toBeChecked()
    await expect(page.locator(selectors.radio('3'))).toBeFocused()

    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')

    await expect(page.locator(selectors.radio('1'))).toBeChecked()
  })

  test('selects an option with the mouse', async ({ page }) => {
    await page.getByText('Neutral').click()

    await expect(page.locator(selectors.radio('4'))).toBeChecked()
  })
})

test.describe('Switch status variant focus', () => {
  const WARNING_FOCUS_COLOR = /rgb\(140, 79, 23\)/

  ;['small', 'invalid'].forEach((story) => {
    test(`keeps the variant focus colour when ${story}`, async ({ page }) => {
      await page.goto(
        `/iframe.html?id=components-switch--status-variants-${story}&viewMode=story`
      )
      await page.waitForSelector(selectors.radio('2'))

      await page.keyboard.press('Tab')

      await expect(page.locator(selectors.option).nth(1)).toHaveCSS(
        'box-shadow',
        WARNING_FOCUS_COLOR
      )
    })
  })

  test('keeps the invalid outline unbroken beside the focused option', async ({
    page,
  }) => {
    await page.goto(
      '/iframe.html?id=components-switch--status-variants-invalid&viewMode=story'
    )
    await page.waitForSelector(selectors.radio('2'))

    const options = page.locator(selectors.option)

    await page.keyboard.press('Tab')
    await expect(options.nth(1)).toHaveCSS('clip-path', 'inset(-5px -2px)')

    await page.keyboard.press('ArrowLeft')
    await expect(options.first()).toHaveCSS(
      'clip-path',
      'inset(-5px -2px -5px -5px)'
    )

    await page.keyboard.press('ArrowLeft')
    await expect(options.last()).toHaveCSS(
      'clip-path',
      'inset(-5px -5px -5px -2px)'
    )
  })
})
