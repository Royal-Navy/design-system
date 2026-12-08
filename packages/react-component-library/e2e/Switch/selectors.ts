export default {
  option: '[data-testid="switch-option"]',
  radio: (name: string) => `[data-testid="switch-input"][value="${name}"]`,
} as const
