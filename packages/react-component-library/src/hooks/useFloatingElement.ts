'use client'

import React, { Dispatch, SetStateAction } from 'react'
import { PositioningStrategy, Placement, VirtualElement } from '@popperjs/core'
import { usePopper } from 'react-popper'

import { useStatefulRef } from './useStatefulRef'

export const useFloatingElement = (
  placement: Placement = 'bottom',
  strategy: PositioningStrategy = 'fixed',
  externalTargetElement: Element | VirtualElement | null = null,
  arrowPadding = 20
): {
  targetElementRef: Dispatch<SetStateAction<Element | null>>
  floatingElement: HTMLElement | null
  floatingElementRef: Dispatch<SetStateAction<HTMLElement | null>>
  forceUpdate: ReturnType<typeof usePopper>['forceUpdate']
  arrowElementRef: Dispatch<SetStateAction<HTMLElement | null>>
  styles: { [key: string]: React.CSSProperties }
  attributes: { [key: string]: { [key: string]: string } | undefined }
} => {
  const [targetElement, targetElementRef] = useStatefulRef()
  const [floatingElement, floatingElementRef] = useStatefulRef<HTMLElement>()
  const [arrowElement, arrowElementRef] = useStatefulRef<HTMLElement>()

  const { styles, attributes, forceUpdate } = usePopper(
    externalTargetElement || targetElement,
    floatingElement,
    {
      modifiers: [
        {
          name: 'arrow',
          options: {
            element: arrowElement,
            padding: arrowPadding,
          },
        },
      ],
      placement,
      strategy,
    }
  )

  return {
    targetElementRef,
    floatingElement,
    floatingElementRef,
    forceUpdate,
    arrowElementRef,
    styles,
    attributes,
  }
}
