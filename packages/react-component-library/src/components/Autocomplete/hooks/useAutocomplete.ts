'use client'

import React, { useMemo, useRef, useState } from 'react'
import { useCombobox, UseComboboxStateChange } from 'downshift'

import { findIndexOfInputValue } from '../helpers'
import {
  ItemsMap,
  SelectBaseOptionAsStringProps,
  SelectChildrenType,
} from '../../SelectBase'

export function useAutocomplete(children: SelectChildrenType): {
  filteredItems: React.ReactElement<SelectBaseOptionAsStringProps>[]
  hasError: boolean
  hasFilter: boolean
  inputRef: React.RefObject<HTMLInputElement>
  itemsMap: ItemsMap
  onInputValueChange: (changes: UseComboboxStateChange<string>) => void
  onIsOpenChange: (changes: UseComboboxStateChange<string>) => void
  onSelectedItemChange: (changes: UseComboboxStateChange<string>) => void
} {
  const [hasError, setHasError] = useState<boolean>(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const [filterValue, setFilterValue] = useState<string>('')

  const { itemsMap, validChildren } = useMemo(() => {
    const valid = React.Children.toArray(children).filter(
      React.isValidElement<SelectBaseOptionAsStringProps>
    )

    return {
      itemsMap: Object.fromEntries(
        valid.map((child) => [child.props.value, child])
      ),
      validChildren: valid,
    }
  }, [children])

  const filteredItems = useMemo(() => {
    if (!filterValue) {
      return validChildren
    }

    const lowerCaseFilter = filterValue.toLowerCase()

    return validChildren.filter((child) =>
      (child.props.children || '').toLowerCase().includes(lowerCaseFilter)
    )
  }, [filterValue, validChildren])

  function getHasError(inputValue: string | undefined): boolean {
    if (!inputValue) {
      return false
    }

    return findIndexOfInputValue(filteredItems, inputValue) === -1
  }

  function onInputValueChange({
    inputValue,
    isOpen,
    type,
  }: UseComboboxStateChange<string>) {
    const isControlledValueUpdate =
      type === useCombobox.stateChangeTypes.ControlledPropUpdatedSelectedItem

    if (!inputValue || (isOpen && !isControlledValueUpdate)) {
      setFilterValue(inputValue || '')
    }

    if (!isOpen) {
      setHasError(getHasError(inputValue))
    }
  }

  function onIsOpenChange({
    inputValue,
    isOpen,
  }: UseComboboxStateChange<string>) {
    if (isOpen) {
      inputRef.current?.focus()
    } else {
      if (!filterValue && inputRef.current) {
        // Scroll to the beginning of the input in Firefox
        inputRef.current.scrollLeft = 0
      }

      const newHasError = getHasError(inputValue)
      setHasError(newHasError)

      inputRef.current?.blur()
    }
  }

  function onSelectedItemChange() {
    setFilterValue('')
  }

  return {
    filteredItems,
    hasFilter: Boolean(filterValue),
    hasError,
    inputRef,
    itemsMap,
    onInputValueChange,
    onIsOpenChange,
    onSelectedItemChange,
  }
}
