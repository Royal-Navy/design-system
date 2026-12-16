import { themeColor } from '@royalnavy/design-tokens'
import { tint } from 'polished'

import { NAVIGATION_CARD_COLOR } from './constants'
import { NavigationCardColorType } from './types'

type Shade = '100' | '200' | '600'

const CUSTOM_COLOR_TINT_PERCENT: Record<Shade, number> = {
  '100': 85,
  '200': 70,
  '600': 0,
}

function isPaletteColor(value: string): value is NavigationCardColorType {
  return (Object.values(NAVIGATION_CARD_COLOR) as string[]).includes(value)
}

function isCssVariable(value: string): boolean {
  return value.trim().startsWith('var(')
}

export function getShade(value: string, shade: Shade): string {
  if (isPaletteColor(value)) {
    return themeColor(value, shade)
  }

  const percent = CUSTOM_COLOR_TINT_PERCENT[shade]

  // polished can't resolve var(), so let the browser mix towards the themed surface
  if (isCssVariable(value)) {
    return percent === 0
      ? value
      : `color-mix(in srgb, ${themeColor(
          'neutral',
          'white'
        )} ${percent}%, ${value})`
  }

  return tint(percent / 100, value)
}
