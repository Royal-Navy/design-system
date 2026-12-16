import {
  getAnimation,
  getBreakpoint,
  getMediaQuery,
  getColor,
  getColorByMode,
  getDarkModeColor,
  getThemeColor,
  getShadow,
  getSpacing,
  getTypography,
  getZIndex,
} from './getters'

export default {
  mq: getMediaQuery,
  mediaQuery: getMediaQuery,
  breakpoint: getBreakpoint,
  animation: getAnimation,
  color: getColor,
  colorByMode: getColorByMode,
  darkModeColor: getDarkModeColor,
  themeColor: getThemeColor,
  fontSize: getTypography,
  shadow: getShadow,
  spacing: getSpacing,
  zIndex: getZIndex,
}
