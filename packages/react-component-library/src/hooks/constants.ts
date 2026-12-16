const CLICK_BUTTON = {
  LEFT: 'left',
  RIGHT: 'right',
} as const

export type ClickType = (typeof CLICK_BUTTON)[keyof typeof CLICK_BUTTON]

export { CLICK_BUTTON }
