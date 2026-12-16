'use client'

import React, { useRef, useCallback, useMemo } from 'react'
import { useSelect, useMultipleSelection, UseSelectProps } from 'downshift'
import isNil from 'lodash/isNil'

import { mergeRefs } from '../../helpers'
import {
  getSelectedItem,
  itemToString,
  SelectBaseProps,
  SelectLayout,
} from '../SelectBase'
import { useExternalId } from '../../hooks/useExternalId'
import { useMenuVisibility } from '../SelectBase/hooks/useMenuVisibility'
import { useVirtualisedOptions } from '../SelectBase/hooks/useVirtualisedOptions'
import { useSelectMenu } from './hooks/useSelectMenu'
import { SelectOptionProps } from './SelectOption'
import { useDropdownDirection } from './hooks/useDropdownDirection'
import {
  isRemovalAction,
  isSelectionAction,
  toggleItemInArray,
} from './helpers/multiSelectHelpers'
import { useMultiSelect } from './hooks/useMultiSelect'
import { useDisplayText } from './hooks/useDisplayText'
import { COMPONENT_SIZE } from '../Forms'

export interface SingleSelectProps extends SelectBaseProps {
  isMulti?: false
}

export interface MultiSelectProps extends SelectBaseProps<string[]> {
  isMulti: true
}

export type SelectProps = SingleSelectProps | MultiSelectProps

export const Select = (props: SelectProps) => {
  const {
    children,
    id: externalId,
    initialIsOpen,
    initialValue,
    onChange,
    value,
    isMulti = false,
    size = COMPONENT_SIZE.FORMS,
    ...rest
  } = props

  const id = useExternalId('select', externalId)
  const inputRef = useRef<HTMLInputElement>(null)

  const { disabledIndexes, filteredItems, items, itemsMap } = useMemo(() => {
    const validChildren = React.Children.toArray(children).filter(
      React.isValidElement<SelectOptionProps>
    )

    return {
      disabledIndexes: validChildren.flatMap((child, index) =>
        child.props.isDisabled ? [index] : []
      ),
      filteredItems: validChildren,
      items: validChildren.map((child) => child.props.value),
      itemsMap: Object.fromEntries(
        validChildren.map((item) => [item.props.value, item])
      ),
    }
  }, [children])

  const { selectedItems, setSelectedItems } = useMultiSelect({
    isMulti,
    initialValue,
    value,
  })

  const callMultiOnChange = useCallback(
    (newValue: string[]) => {
      const handler = onChange as MultiSelectProps['onChange']
      handler?.(newValue)
    },
    [onChange]
  )

  const callSingleOnChange = useCallback(
    (newValue: string | null) => {
      const handler = onChange as SingleSelectProps['onChange']
      handler?.(newValue)
    },
    [onChange]
  )

  const multipleSelection = useMultipleSelection({
    selectedItems: isMulti ? selectedItems : [],
    onStateChange({ selectedItems: newSelectedItems, type }) {
      if (isRemovalAction(type) && newSelectedItems) {
        setSelectedItems(newSelectedItems)
        callMultiOnChange(newSelectedItems)
      }
    },
  })

  const isMultiHookOptions: Partial<UseSelectProps<string>> = {
    selectedItem: null,
    stateReducer(state, actionAndChanges) {
      const { changes, type } = actionAndChanges

      if (isSelectionAction(type)) {
        return {
          ...changes,
          isOpen: true, // Keeps menu open after selection is made
          highlightedIndex: state.highlightedIndex,
        }
      }

      return changes
    },
    onStateChange({ type, selectedItem: newSelectedItem }) {
      if (isSelectionAction(type) && newSelectedItem) {
        const newSelectedItems = toggleItemInArray(
          selectedItems,
          newSelectedItem
        )

        setSelectedItems(newSelectedItems)
        callMultiOnChange(newSelectedItems)
      }
    },
  }

  const isControlled = value !== undefined

  const isSingleHookOptions: Partial<UseSelectProps<string>> = {
    selectedItem: undefined,
    onSelectedItemChange: ({ selectedItem: newItem }) => {
      callSingleOnChange(newItem ?? null)
    },
    [isControlled ? 'selectedItem' : 'initialSelectedItem']: getSelectedItem(
      isControlled ? (value as string | null) : (initialValue as string | null),
      itemsMap
    ),
  }

  const {
    getItemProps,
    getMenuProps,
    getToggleButtonProps,
    highlightedIndex,
    isOpen,
    openMenu,
    reset,
    selectedItem,
  } = useSelect<string>({
    itemToString: (item) => itemToString(item, itemsMap),
    initialIsOpen,
    items,
    ...(isMulti ? isMultiHookOptions : isSingleHookOptions),
  })

  const { menuRef, options, virtualisedHeight } = useVirtualisedOptions({
    count: items.length,
    disabledIndexes,
    highlightedIndex,
    isOpen,
    size,
  })

  const { triggerRef, popupPosition } = useDropdownDirection(230, isOpen)

  const { onInputFocusHandler } = useMenuVisibility(isOpen, openMenu)
  const { onMenuKeyDownHandler } = useSelectMenu(inputRef)

  const handleClearButtonClick = useCallback(() => {
    if (!isMulti) {
      reset()
      return
    }

    setSelectedItems([])
    callMultiOnChange([])
  }, [isMulti, reset, setSelectedItems, callMultiOnChange])

  const displayText = useDisplayText({
    isMulti,
    selectedItem,
    selectedItems,
    itemsMap,
    inputRef,
  })

  const hasSelectedItem = useMemo(
    () => (isMulti ? selectedItems.length > 0 : !isNil(selectedItem)),
    [isMulti, selectedItems, selectedItem]
  )

  return (
    <SelectLayout
      hasSelectedItem={hasSelectedItem}
      id={id}
      inputProps={{
        ...getToggleButtonProps({
          onFocus: onInputFocusHandler,
          onMouseDown: (event) => {
            // This is crucial for correct focus and click behavior
            // Without this, Downshift internal state gets mixed up
            event.preventDefault()
          },
        }),
        ref: mergeRefs([inputRef, triggerRef]),
        'aria-expanded': undefined,
      }}
      inputWrapperProps={multipleSelection.getDropdownProps()}
      isOpen={isOpen}
      menuProps={getMenuProps({
        onKeyDown: onMenuKeyDownHandler,
        ref: menuRef,
      })}
      onClearButtonClick={handleClearButtonClick}
      toggleButtonProps={getToggleButtonProps()}
      tooltipText={displayText}
      value={displayText}
      popupPosition={popupPosition}
      size={size}
      virtualisedOptionsHeight={virtualisedHeight}
      {...{
        readOnly: true,
        ...rest,
      }}
    >
      {options.map(({ index, optionProps }) => {
        const child = filteredItems[index]
        const isSelected = isMulti
          ? selectedItems.includes(child.props.value)
          : selectedItem === child.props.value

        return React.cloneElement(child, {
          ...child.props,
          ...getItemProps({
            index,
            disabled: child.props.isDisabled,
            item: child.props.value,
            key: `select-option-${child.props.value}`,
          }),
          ...optionProps,
          isHighlighted: highlightedIndex === index,
          isSelected,
          showCheckbox: isMulti,
          title: child.props.children,
        })
      })}
    </SelectLayout>
  )
}

Select.displayName = 'Select'
