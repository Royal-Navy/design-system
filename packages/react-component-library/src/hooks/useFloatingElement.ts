'use client'

import React, { Dispatch, SetStateAction } from 'react'
import {
  arrow,
  autoPlacement,
  autoUpdate,
  flip,
  limitShift,
  shift,
  useFloating,
  type Placement as FixedPlacement,
  type Strategy,
  type VirtualElement,
} from '@floating-ui/react-dom'

import { useStatefulRef } from './useStatefulRef'

type AutoPlacement = 'auto' | 'auto-start' | 'auto-end'

export type Placement = FixedPlacement | AutoPlacement

function isAutoPlacement(placement: Placement): placement is AutoPlacement {
  return placement.startsWith('auto')
}

function getPlacementMiddleware(placement: Placement) {
  if (!isAutoPlacement(placement)) {
    return flip({ fallbackStrategy: 'initialPlacement' })
  }

  // Popper tried both alignments for `auto-start` and `auto-end`, start first.
  return autoPlacement({ alignment: placement === 'auto' ? null : 'start' })
}

export const useFloatingElement = (
  placement: Placement = 'bottom',
  strategy: Strategy = 'fixed',
  externalTargetElement: Element | VirtualElement | null = null,
  arrowPadding = 20
): {
  targetElementRef: Dispatch<SetStateAction<Element | null>>
  floatingElement: HTMLElement | null
  floatingElementRef: Dispatch<SetStateAction<HTMLElement | null>>
  forceUpdate: () => void
  arrowElementRef: Dispatch<SetStateAction<HTMLElement | null>>
  styles: { [key: string]: React.CSSProperties }
  attributes: { [key: string]: { [key: string]: string } | undefined }
} => {
  const [targetElement, targetElementRef] = useStatefulRef()
  const [floatingElement, floatingElementRef] = useStatefulRef<HTMLElement>()
  const [arrowElement, arrowElementRef] = useStatefulRef<HTMLElement>()

  const {
    floatingStyles,
    middlewareData,
    placement: calculatedPlacement,
    update,
  } = useFloating({
    placement: isAutoPlacement(placement) ? undefined : placement,
    strategy,
    elements: {
      reference: externalTargetElement || targetElement,
      floating: floatingElement,
    },
    middleware: [
      getPlacementMiddleware(placement),
      shift({ limiter: limitShift() }),
      arrow({ element: arrowElement, padding: arrowPadding }),
    ],
    whileElementsMounted: autoUpdate,
  })

  return {
    targetElementRef,
    floatingElement,
    floatingElementRef,
    forceUpdate: update,
    arrowElementRef,
    styles: {
      popper: floatingStyles,
      arrow: {
        position: 'absolute',
        left: middlewareData.arrow?.x,
        top: middlewareData.arrow?.y,
      },
    },
    attributes: {
      popper: { 'data-popper-placement': calculatedPlacement },
    },
  }
}
