'use client'

import React, { useCallback, useMemo, useRef } from 'react'
import {
  defaultRangeExtractor,
  observeElementRect,
  Range,
  Rect,
  useVirtualizer,
  Virtualizer,
} from '@tanstack/react-virtual'

import { ComponentSizeType } from '../../Forms'
import { TEXT_INPUT_INPUT_HEIGHT } from '../../TextInput/partials/StyledInput'
import { OPTIONS_MAX_HEIGHT, VIRTUALISATION_THRESHOLD } from '../constants'

const OVERSCAN = 10

const NO_INDEXES: number[] = []

type OptionsVirtualizer = Virtualizer<HTMLUListElement, HTMLLIElement>

export interface VirtualisedOption {
  index: number
  optionProps: {
    'aria-posinset'?: number
    'aria-setsize'?: number
    style?: React.CSSProperties
  }
}

interface UseVirtualisedOptionsParams {
  count: number
  disabledIndexes?: number[]
  highlightedIndex: number
  isOpen: boolean
  size: ComponentSizeType
}

// A virtualised menu always fills its max height, but environments without
// layout (e.g. jsdom) measure it as zero, which would render no options.
function observeRectWithMinimumHeight(
  instance: OptionsVirtualizer,
  onChange: (rect: Rect) => void
) {
  return observeElementRect(instance, (rect) =>
    onChange({ ...rect, height: Math.max(rect.height, OPTIONS_MAX_HEIGHT) })
  )
}

function withNeighbours(indexes: number[]): number[] {
  return indexes.flatMap((index) => [index - 1, index, index + 1])
}

function withMountedIndexes(
  indexes: number[],
  mountedIndexes: number[],
  count: number
): number[] {
  const missingIndexes = mountedIndexes.filter(
    (index) => index >= 0 && index < count && !indexes.includes(index)
  )

  if (!missingIndexes.length) {
    return indexes
  }

  return Array.from(new Set([...indexes, ...missingIndexes])).sort(
    (a, b) => a - b
  )
}

function getInitialOffset(
  highlightedIndex: number,
  optionHeight: number
): number {
  return Math.max((highlightedIndex + 1) * optionHeight - OPTIONS_MAX_HEIGHT, 0)
}

export function useVirtualisedOptions({
  count,
  disabledIndexes = NO_INDEXES,
  highlightedIndex,
  isOpen,
  size,
}: UseVirtualisedOptionsParams): {
  menuRef: React.RefObject<HTMLUListElement>
  options: VirtualisedOption[]
  virtualisedHeight: number | undefined
} {
  const menuRef = useRef<HTMLUListElement>(null)
  const isVirtualised = isOpen && count > VIRTUALISATION_THRESHOLD
  const optionHeight = Number.parseInt(TEXT_INPUT_INPUT_HEIGHT[size], 10)

  // Downshift scrolls to the highlighted option and reads the disabled state
  // from mounted elements, so the highlighted option stays mounted, as do
  // disabled options and the options either side that navigation can land on.
  const mountedIndexes = useMemo(
    () => [highlightedIndex, ...withNeighbours(disabledIndexes)],
    [disabledIndexes, highlightedIndex]
  )

  const rangeExtractor = useCallback(
    (range: Range) =>
      withMountedIndexes(
        defaultRangeExtractor(range),
        mountedIndexes,
        range.count
      ),
    [mountedIndexes]
  )

  const virtualizer = useVirtualizer<HTMLUListElement, HTMLLIElement>({
    count,
    enabled: isVirtualised,
    estimateSize: () => optionHeight,
    getScrollElement: () => menuRef.current,
    initialOffset: () => getInitialOffset(highlightedIndex, optionHeight),
    initialRect: { width: 0, height: OPTIONS_MAX_HEIGHT },
    observeElementRect: observeRectWithMinimumHeight,
    overscan: OVERSCAN,
    rangeExtractor,
  })

  if (!isOpen) {
    return { menuRef, options: [], virtualisedHeight: undefined }
  }

  if (!isVirtualised) {
    return {
      menuRef,
      options: Array.from({ length: count }, (_, index) => ({
        index,
        optionProps: {},
      })),
      virtualisedHeight: undefined,
    }
  }

  return {
    menuRef,
    options: virtualizer.getVirtualItems().map(({ index, start }) => ({
      index,
      optionProps: {
        'aria-posinset': index + 1,
        'aria-setsize': count,
        style: { transform: `translateY(${start}px)` },
      },
    })),
    virtualisedHeight: virtualizer.getTotalSize(),
  }
}
