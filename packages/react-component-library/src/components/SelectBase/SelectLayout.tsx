'use client'

import { UseSelectReturnValue, UseComboboxReturnValue } from 'downshift'
import React, { useState } from 'react'

import { mergeRefs } from '../../helpers'
import { ArrowButton } from '../Select/ArrowButton'
import { ClearButton } from '../InlineButtons/ClearButton'
import { ComponentWithClass } from '../../common/ComponentWithClass'
import { SelectChildWithStringType } from './types'
import { StyledInput } from './partials/StyledInput'
import { StyledInputWrapper } from './partials/StyledInputWrapper'
import { StyledLabel } from '../TextInput/partials/StyledLabel'
import { StyledOptions } from './partials/StyledOptions'
import { StyledOptionsWrapper } from './partials/StyledOptionsWrapper'
import { StyledOuterWrapper } from './partials/StyledOuterWrapper'
import { StyledSelect } from './partials/StyledSelect'
import { StyledTextInput } from './partials/StyledTextInput'
import { StyledTooltip } from './partials/StyledTooltip'
import { useExternalId } from '../../hooks/useExternalId'
import { useStatefulRef } from '../../hooks/useStatefulRef'
import { StyledFloatingBox } from './partials/StyledFloatingBox'
import { StyledInlineButtonsNoBorder } from '../InlineButtons/partials/StyledInlineButtons'
import { ComponentSizeType } from '../Forms'
import { VIRTUALISED_OPTIONS_HEIGHT_PROPERTY } from './constants'
import { useOptionsPosition } from './hooks/useOptionsPosition'

type ComboboxReturnValueType = UseComboboxReturnValue<SelectChildWithStringType>
type SelectReturnValueType = UseSelectReturnValue<SelectChildWithStringType>

export interface SelectLayoutProps extends ComponentWithClass {
  hasLabelFocus?: boolean
  hasSelectedItem: boolean
  id: string
  inputProps: ReturnType<ComboboxReturnValueType['getInputProps']>
  inputWrapperProps?: ReturnType<ComboboxReturnValueType['getComboboxProps']>
  isDisabled?: boolean
  isInvalid?: boolean
  isOpen: boolean
  hideClearButton?: boolean
  label: string
  menuProps:
    | ReturnType<ComboboxReturnValueType['getMenuProps']>
    | ReturnType<SelectReturnValueType['getMenuProps']>
  onChange?: (value: string | null) => void
  onClearButtonClick: (event: React.MouseEvent<HTMLButtonElement>) => void
  toggleButtonProps:
    | ReturnType<ComboboxReturnValueType['getToggleButtonProps']>
    | ReturnType<SelectReturnValueType['getToggleButtonProps']>
  tooltipText: string
  value?: string
  size: ComponentSizeType
  virtualisedOptionsHeight?: number
}

const isEllipsisActive = (el: HTMLInputElement | null): boolean => {
  return Boolean(el && el.offsetWidth < el.scrollWidth)
}

function getOptionsStyle(
  virtualisedOptionsHeight: number | undefined
): React.CSSProperties | undefined {
  if (virtualisedOptionsHeight === undefined) {
    return undefined
  }

  return {
    [VIRTUALISED_OPTIONS_HEIGHT_PROPERTY]: `${virtualisedOptionsHeight}px`,
  } as React.CSSProperties
}

export const SelectLayout = ({
  children,
  className,
  hasLabelFocus = false,
  hasSelectedItem,
  id,
  inputProps,
  inputWrapperProps,
  isDisabled = false,
  isInvalid,
  isOpen,
  hideClearButton,
  label,
  menuProps,
  onClearButtonClick,
  toggleButtonProps,
  tooltipText,
  value,
  size,
  virtualisedOptionsHeight,
  ...rest
}: SelectLayoutProps) => {
  const [hasHover, setHasHover] = useState<boolean>(false)
  const labelId = useExternalId('label')
  const [floatingBoxTarget, setFloatingBoxTarget] =
    useStatefulRef<HTMLInputElement>()
  const { optionsRef, optionsStyles, popupPosition, targetRef } =
    useOptionsPosition(isOpen)
  const { ref, ...inputPropsRest } = inputProps

  return (
    <>
      <StyledSelect
        className={className}
        data-testid="select"
        aria-labelledby={labelId}
      >
        <StyledTextInput ref={targetRef} data-testid="text-input-container">
          <StyledOuterWrapper
            $hasFocus={isOpen}
            $isDisabled={isDisabled}
            $isInvalid={isInvalid}
            $popupPosition={popupPosition}
            $size={size}
            data-testid="select-outer-wrapper"
          >
            <StyledInputWrapper
              data-testid="select-input-wrapper"
              aria-controls={id}
              {...inputWrapperProps}
            >
              <StyledLabel
                $hasContent={hasSelectedItem}
                $hasFocus={hasLabelFocus}
                $size={size}
                htmlFor={id}
                id={labelId}
                data-testid="select-label"
              >
                {label}
              </StyledLabel>
              <StyledInput
                ref={mergeRefs([setFloatingBoxTarget, ref])}
                $hasLabel
                $size={size}
                data-testid="select-input"
                disabled={isDisabled}
                value={value}
                onMouseEnter={() => {
                  if (!isDisabled) {
                    setHasHover(true)
                  }
                }}
                onMouseLeave={() => setHasHover(false)}
                {...rest}
                {...inputPropsRest}
                aria-labelledby={labelId}
                id={id}
              />
            </StyledInputWrapper>
            <StyledInlineButtonsNoBorder>
              {hasSelectedItem && !hideClearButton && (
                <ClearButton
                  isDisabled={isDisabled}
                  onClick={onClearButtonClick}
                  size={size}
                />
              )}
              <ArrowButton
                hasHover={hasHover}
                isDisabled={isDisabled}
                isOpen={isOpen}
                size={size}
                {...toggleButtonProps}
              />
            </StyledInlineButtonsNoBorder>
          </StyledOuterWrapper>
        </StyledTextInput>
        <StyledOptionsWrapper
          ref={optionsRef}
          data-testid="select-options-wrapper"
          $isVisible={isOpen}
          $position={popupPosition}
          $size={size}
          style={optionsStyles}
        >
          <StyledOptions
            {...menuProps}
            $isVirtualised={virtualisedOptionsHeight !== undefined}
            $size={size}
            aria-labelledby={labelId}
            data-testid="select-options"
            style={getOptionsStyle(virtualisedOptionsHeight)}
            tabIndex={0}
          >
            {children}
          </StyledOptions>
        </StyledOptionsWrapper>
      </StyledSelect>
      <StyledFloatingBox
        placement="bottom"
        scheme="dark"
        isVisible={
          hasHover &&
          Boolean(tooltipText) &&
          isEllipsisActive(floatingBoxTarget)
        }
        targetElement={floatingBoxTarget}
      >
        <StyledTooltip>{tooltipText}</StyledTooltip>
      </StyledFloatingBox>
    </>
  )
}

SelectLayout.displayName = 'SelectLayout'
