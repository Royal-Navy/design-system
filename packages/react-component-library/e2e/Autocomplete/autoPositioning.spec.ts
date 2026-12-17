import { expect, test } from '../fixtures'
import selectors from './selectors'

test.describe('Autocomplete, auto positioning', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-autocomplete--auto-positioning&viewMode=story',
      {
        waitUntil: 'domcontentloaded',
      }
    )
  })

  test('opens upwards when there is not enough space below', async ({
    page,
  }) => {
    await expect(page.locator(selectors.option).first()).toBeInViewport()

    const input = await page.locator(selectors.outerWrapper).boundingBox()
    const options = await page.locator(selectors.optionsWrapper).boundingBox()

    expect(options.y + options.height).toBeCloseTo(input.y, 0)
    expect(options.x).toBeCloseTo(input.x, 0)
    expect(options.width).toBeCloseTo(input.width, 0)
  })
})
