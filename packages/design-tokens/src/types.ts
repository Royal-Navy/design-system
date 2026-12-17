import animationTokens from './tokens/light/animation.json'
import breakpointsTokens from './tokens/light/breakpoints.json'
import colorsTokens from './tokens/light/colors.json'
import shadowsTokens from './tokens/light/shadows.json'
import spacingTokens from './tokens/light/spacing.json'
import typographyTokens from './tokens/light/typography.json'
import zindexTokens from './tokens/light/zindex.json'

// Only used via typeof, so the token shapes are inlined into the published types
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const tokens = {
  animationTokens,
  breakpointsTokens,
  colorsTokens,
  shadowsTokens,
  spacingTokens,
  typographyTokens,
  zindexTokens,
}

export type Tokens = typeof tokens

export type ColorMode = 'light' | 'dark'

export type Theme = Tokens & { mode: string; colorMode?: ColorMode }

export type ThemeProps = { theme?: Theme }

export type AnimationTiming = keyof Tokens['animationTokens']['timing']

export type BreakpointSize = keyof Tokens['breakpointsTokens']['breakpoint']

export type Breakpoint = {
  breakpoint: string
}

export type ColorGroup = keyof Tokens['colorsTokens']['color']

export type ColorShade =
  | 'black'
  | 'white'
  | '000'
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900'

export type ShadowWeight = keyof Tokens['shadowsTokens']['shadow']

export type Spacing = keyof Tokens['spacingTokens']['spacing']

export type TypographySize = keyof Tokens['typographyTokens']['typography']

export type ZIndexGroup = keyof Tokens['zindexTokens']['zindex']
