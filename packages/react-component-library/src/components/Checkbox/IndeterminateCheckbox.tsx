'use client'

import React, { useRef, useEffect, HTMLProps } from 'react'

import { Checkbox } from '.'
import { CHECKBOX_RADIO_VARIANT } from '../CheckboxRadioBase'

export const IndeterminateCheckbox = ({
  indeterminate,
  disabled,
  ...rest
}: { indeterminate?: boolean } & Omit<HTMLProps<HTMLInputElement>, 'size'>) => {
  const ref = useRef<HTMLInputElement>(null!)

  useEffect(() => {
    if (typeof indeterminate === 'boolean') {
      ref.current.indeterminate = !rest.checked && indeterminate
    }
  }, [ref, indeterminate, rest.checked])

  return (
    <Checkbox
      ref={ref}
      variant={CHECKBOX_RADIO_VARIANT.NO_CONTAINER}
      isDisabled={disabled}
      {...rest}
    />
  )
}
