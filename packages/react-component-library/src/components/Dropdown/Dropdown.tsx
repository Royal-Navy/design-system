'use client'

import React from 'react'
import ReactSelect from 'react-select'
import { ValueType } from 'react-select/src/types'
import { themeColor, spacing } from '@royalnavy/design-tokens'
import { styled } from 'styled-components'

import { DropdownIndicator } from './DropdownIndicator'
import { DropdownLabel } from './DropdownLabel'
import { DropdownOption } from './DropdownOption'
import { DropdownPlaceholder } from './DropdownPlaceholder'

export interface DropdownProps {
  /**
   * Toggles whether the list is open on first render.
   */
  initialIsOpen?: boolean
  /**
   * Handler called when an option is clicked.
   */
  onSelect?: (value: string) => void
  /**
   * Array of options to display within the component.
   */
  options: DropdownOption[]
  /**
   * Text label to display within the component.
   */
  label: string
  /**
   * Optional icon component to display next to the label.
   */
  labelIcon?: React.ReactNode
}

// react-select v4 only ships CommonJS to Node, where the default import is the whole module
const Select: typeof ReactSelect =
  (ReactSelect as unknown as { default?: typeof ReactSelect }).default ??
  ReactSelect

const StyledSelect = styled(Select)`
  .rn-dropdown__control {
    background-color: ${themeColor('neutral', 'white')};
    border-color: ${themeColor('neutral', '200')};
  }

  // ie 11 fix: https://github.com/philipwalton/flexbugs/issues/231#issuecomment-362790042
  .rn-dropdown__control:after {
    content: '';
    min-height: inherit;
    font-size: 0;
  }

  .rn-dropdown__placeholder {
    color: ${themeColor('neutral', '500')};
  }

  .rn-dropdown__control--is-focused {
    border-color: ${themeColor('action', '600')};
    box-shadow: 0 0 0 1px ${themeColor('action', '600')};
  }

  .rn-dropdown__control--menu-is-open {
    .rn-arrow {
      transform: rotate(180deg) translateY(1px);
    }

    .rn-arrow__fill {
      fill: ${themeColor('action', '600')};
    }
  }

  .rn-dropdown__dropdown-indicator {
    padding-left: (40px - 11px)/2;
    padding-right: (40px - 11px)/2;
  }

  .rn-dropdown__indicator-separator {
    display: none;
  }

  .rn-dropdown__menu {
    background-color: ${themeColor('neutral', 'white')};
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.1);
    top: 102%;
    margin: ${spacing('6')} 0 0 5%;
    width: 95%;
  }

  .rn-dropdown__menu-list {
    border: 2px solid ${themeColor('action', '600')};
    border-radius: 4px;
    padding: ${spacing('2')};
  }

  .rn-dropdown__menu:before {
    display: block;
    border-style: solid;
    border-width: 0 7px 7px;
    border-color: ${themeColor('action', '600')} transparent;
    position: absolute;
    top: -7px;
    right: 0.9rem;
    width: 0;
    z-index: 0;
    content: '';
  }

  .rn-dropdown__menu:after {
    display: block;
    border-style: solid;
    border-width: 0 6px 6px;
    border-color: ${themeColor('neutral', 'white')} transparent;
    position: absolute;
    top: -3px;
    right: 0.9rem;
    width: 0;
    z-index: 1;
    content: '';
    transform: translateX(-1px);
  }

  .rn-dropdown__option,
  .rn-dropdown__option--is-selected,
  .rn-dropdown__option--is-focused {
    color: ${themeColor('neutral', '500')};
  }

  .rn-dropdown__option {
    border-radius: 4px;
    padding: ${spacing('6')} ${spacing('4')};
  }

  .rn-dropdown__option--is-selected {
    background-color: ${themeColor('neutral', 'white')};
  }

  .rn-dropdown__option--is-focused,
  .rn-dropdown__option--is-focused.rn-dropdown__option--is-selected {
    background-color: ${themeColor('neutral', '100')};
  }

  .rn-dropdown__single-value
    .rn-dropdownlabel
    .rn-dropdownlabel__end-adornment {
    display: none;
  }
`
/**
 * @deprecated
 */
export const Dropdown = ({
  initialIsOpen,
  onSelect,
  options,
  label,
  ...rest
}: DropdownProps) => {
  const onChange = (option: ValueType<DropdownOption, boolean>) => {
    const dropdownOption = option as DropdownOption
    onSelect?.(dropdownOption.value)
  }

  return (
    <StyledSelect
      aria-label={label}
      classNamePrefix="rn-dropdown"
      components={{ DropdownIndicator, Placeholder: DropdownPlaceholder }}
      controlShouldRenderValue={false}
      defaultMenuIsOpen={initialIsOpen}
      formatOptionLabel={DropdownLabel}
      isSearchable={false}
      options={options}
      onChange={onChange}
      placeholder={label}
      {...rest}
    />
  )
}
