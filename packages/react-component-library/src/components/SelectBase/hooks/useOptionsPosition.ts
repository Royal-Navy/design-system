'use client'

import React, { Dispatch, SetStateAction, useEffect, useRef } from 'react'
import { autoUpdate, flip, size, useFloating } from '@floating-ui/react-dom'

import { PopupPosition } from '../SelectBaseProps'
import { useStatefulRef } from '../../../hooks/useStatefulRef'

export function useOptionsPosition(isOpen: boolean): {
  optionsRef: Dispatch<SetStateAction<HTMLElement | null>>
  optionsStyles: React.CSSProperties
  popupPosition: PopupPosition
  targetRef: Dispatch<SetStateAction<HTMLElement | null>>
} {
  const [targetElement, targetRef] = useStatefulRef<HTMLElement>()
  const [optionsElement, optionsRef] = useStatefulRef<HTMLElement>()
  const tallestHeightRef = useRef(0)

  useEffect(() => {
    if (!isOpen) {
      tallestHeightRef.current = 0
    }
  }, [isOpen])

  const { floatingStyles, placement } = useFloating({
    placement: 'bottom-start',
    strategy: 'fixed',
    elements: {
      reference: targetElement,
      // The options stay mounted when closed, so this avoids tracking them
      floating: isOpen ? optionsElement : null,
    },
    middleware: [
      size({
        apply({ elements, rects }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`,
          })
        },
      }),
      // Reserving the tallest height stops the options from switching sides as
      // an Autocomplete filters them
      flip(({ rects }) => {
        tallestHeightRef.current = Math.max(
          tallestHeightRef.current,
          rects.floating.height
        )

        return {
          crossAxis: false,
          padding: {
            bottom: tallestHeightRef.current - rects.floating.height,
            top: tallestHeightRef.current - rects.floating.height,
          },
        }
      }),
    ],
    whileElementsMounted: autoUpdate,
  })

  return {
    optionsRef,
    optionsStyles: floatingStyles,
    popupPosition: placement.startsWith('top') ? 'above' : 'below',
    targetRef,
  }
}
