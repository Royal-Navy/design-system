import { styled, css } from 'styled-components'
import {
  themeColor,
  color,
  colorByMode,
  spacing,
} from '@royalnavy/design-tokens'

import { SWITCH_OPTION_VARIANT } from '../constants'
import { SwitchOptionVariantType } from '../SwitchOption'

interface StyledSwitchOptionProps {
  $isActive?: boolean
  $isDisabled?: boolean
  $variant?: SwitchOptionVariantType
}

type VariantActiveStyle = {
  backgroundColor: string
  color: string
  borderColor: string
  focusBorderColor: string
  focusHaloColor: string
}

const VARIANT_ACTIVE_STYLES: Record<string, VariantActiveStyle> = {
  [SWITCH_OPTION_VARIANT.PRIMARY]: {
    backgroundColor: themeColor('action', '600'),
    color: color('neutral', 'white'),
    borderColor: themeColor('action', '600'),
    focusBorderColor: themeColor('action', '500'),
    focusHaloColor: themeColor('action', '100'),
  },
  [SWITCH_OPTION_VARIANT.SECONDARY]: {
    backgroundColor: themeColor('action', '100'),
    color: themeColor('action', '800'),
    borderColor: themeColor('action', '600'),
    focusBorderColor: themeColor('action', '500'),
    focusHaloColor: themeColor('action', '100'),
  },
  [SWITCH_OPTION_VARIANT.TERTIARY]: {
    backgroundColor: themeColor('neutral', 'white'),
    color: colorByMode('action', '600', '400'),
    borderColor: colorByMode('action', '600', '400'),
    focusBorderColor: themeColor('action', '500'),
    focusHaloColor: themeColor('action', '100'),
  },
  [SWITCH_OPTION_VARIANT.DANGER]: {
    backgroundColor: themeColor('danger', '700'),
    color: color('neutral', 'white'),
    borderColor: themeColor('danger', '700'),
    focusBorderColor: themeColor('danger', '700'),
    focusHaloColor: themeColor('danger', '100'),
  },
  [SWITCH_OPTION_VARIANT.SUCCESS]: {
    backgroundColor: themeColor('success', '800'),
    color: color('neutral', 'white'),
    borderColor: themeColor('success', '800'),
    focusBorderColor: colorByMode('success', '800', '900'),
    focusHaloColor: themeColor('success', '100'),
  },
  [SWITCH_OPTION_VARIANT.WARNING]: {
    backgroundColor: themeColor('warning', '300'),
    color: themeColor('warning', '800'),
    borderColor: themeColor('warning', '300'),
    focusBorderColor: colorByMode('warning', '800', '700'),
    focusHaloColor: themeColor('warning', '100'),
  },
  [SWITCH_OPTION_VARIANT.NEUTRAL]: {
    backgroundColor: colorByMode('neutral', '500', '200'),
    color: color('neutral', 'white'),
    borderColor: colorByMode('neutral', '500', '200'),
    focusBorderColor: themeColor('neutral', '500'),
    focusHaloColor: themeColor('neutral', '100'),
  },
}

function getVariantActiveStyles(
  $variant: SwitchOptionVariantType = SWITCH_OPTION_VARIANT.PRIMARY
) {
  const styles = VARIANT_ACTIVE_STYLES[$variant]
  return css`
    background-color: ${styles.backgroundColor};
    color: ${styles.color};
    border-color: ${styles.borderColor};
    cursor: default;
    outline: none;
    z-index: 1;

    &:focus-within,
    &:active {
      outline: none;
      border-color: var(--switch-focus-color);
      box-shadow: 0 0 0 2px var(--switch-focus-color),
        0 0 0 5px var(--switch-focus-halo-color);
    }
  `
}

const STATUS_VARIANTS = new Set<SwitchOptionVariantType>([
  SWITCH_OPTION_VARIANT.DANGER,
  SWITCH_OPTION_VARIANT.SUCCESS,
  SWITCH_OPTION_VARIANT.WARNING,
  SWITCH_OPTION_VARIANT.NEUTRAL,
])

function isStatusVariant(
  $variant?: SwitchOptionVariantType
): $variant is SwitchOptionVariantType {
  return Boolean($variant && STATUS_VARIANTS.has($variant))
}

export const StyledSwitchOption = styled.label<StyledSwitchOptionProps>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 ${spacing('6')};
  border: 1px solid ${themeColor('neutral', '200')};
  color: ${themeColor('neutral', '400')};
  font-size: inherit;
  font-weight: 600;
  user-select: none;
  cursor: pointer;
  z-index: 0;

  ${({ $variant }) => {
    const styles = $variant && VARIANT_ACTIVE_STYLES[$variant]

    return (
      styles &&
      css`
        --switch-focus-color: ${styles.focusBorderColor};
        --switch-focus-halo-color: ${styles.focusHaloColor};
      `
    )
  }}

  &:nth-child(n + 2) {
    margin-left: -1px;
  }

  &:first-of-type {
    border-top-left-radius: 15px;
    border-bottom-left-radius: 15px;
  }

  &:last-of-type {
    border-top-right-radius: 15px;
    border-bottom-right-radius: 15px;
  }

  ${({ $isDisabled }) =>
    $isDisabled &&
    css`
      border-color: transparent;
      cursor: not-allowed;

      &:hover {
        background-color: initial;
      }
    `}

  ${({ $isActive, $variant }) => $isActive && getVariantActiveStyles($variant)}

  ${({ $isDisabled, $isActive }) =>
    !$isDisabled &&
    !$isActive &&
    css`
      &:hover {
        background-color: ${themeColor('neutral', '100')};
        color: ${themeColor('neutral', '400')};
        border-color: ${themeColor('neutral', '200')};
      }

      &:focus-within,
      &:active {
        z-index: 2;
        outline: none;
        border-color: var(--switch-focus-color);
        box-shadow: 0 0 0 2px var(--switch-focus-color),
          0 0 0 5px var(--switch-focus-halo-color);
      }
    `}

  ${({ $isDisabled, $isActive, $variant }) =>
    $isDisabled &&
    $isActive &&
    !isStatusVariant($variant) &&
    css`
      background-color: ${themeColor('neutral', '100')};
      border-color: ${themeColor('neutral', '100')};
      color: ${themeColor('neutral', '400')};
      cursor: not-allowed;

      &&& {
        &:hover,
        &:focus-within,
        &:active {
          background-color: ${themeColor('neutral', '100')};
          border-color: transparent;
          box-shadow: none;
        }
      }
    `}

  ${({ $isDisabled, $isActive, $variant }) =>
    $isDisabled &&
    $isActive &&
    isStatusVariant($variant) &&
    css`
      cursor: not-allowed;
      opacity: 0.6;

      &&& {
        &:hover,
        &:focus-within,
        &:active {
          background-color: ${VARIANT_ACTIVE_STYLES[$variant].backgroundColor};
          box-shadow: none;
        }
      }
    `}
`
