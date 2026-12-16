import type { Placement } from '../../hooks/useFloatingElement'

const PLACEMENTS: Placement[] = [
  'auto',
  'auto-start',
  'auto-end',
  'top',
  'top-start',
  'top-end',
  'right',
  'right-start',
  'right-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'left',
  'left-start',
  'left-end',
]

export const placementArgType = {
  control: 'select',
  options: PLACEMENTS,
  // Storybook ignores URL args whose inferred type is a union
  type: 'string',
  table: { type: { summary: 'Placement' } },
} as const
