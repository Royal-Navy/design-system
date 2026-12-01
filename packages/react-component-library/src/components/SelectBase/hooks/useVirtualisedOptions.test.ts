import { renderHook } from '@testing-library/react'

import { COMPONENT_SIZE, ComponentSizeType } from '../../Forms'
import { VIRTUALISATION_THRESHOLD } from '../constants'
import { useVirtualisedOptions } from './useVirtualisedOptions'

const LARGE_COUNT = 10000

interface RenderOptions {
  count?: number
  disabledIndexes?: number[]
  highlightedIndex?: number
  isOpen?: boolean
  size?: ComponentSizeType
}

function renderVirtualisedOptionsHook({
  count = LARGE_COUNT,
  disabledIndexes = [],
  highlightedIndex = -1,
  isOpen = true,
  size = COMPONENT_SIZE.FORMS,
}: RenderOptions = {}) {
  return renderHook(
    (props: Required<RenderOptions>) => useVirtualisedOptions(props),
    { initialProps: { count, disabledIndexes, highlightedIndex, isOpen, size } }
  )
}

function renderVirtualisedOptions(options: RenderOptions = {}) {
  return renderVirtualisedOptionsHook(options).result.current
}

function renderThenHighlight(highlightedIndex: number) {
  const { rerender, result } = renderVirtualisedOptionsHook()

  rerender({
    count: LARGE_COUNT,
    disabledIndexes: [],
    highlightedIndex,
    isOpen: true,
    size: COMPONENT_SIZE.FORMS,
  })

  return result.current
}

function getIndexes({ options }: ReturnType<typeof useVirtualisedOptions>) {
  return options.map(({ index }) => index)
}

function isContiguous(indexes: number[]) {
  return indexes.every((index, position) => index === indexes[0] + position)
}

describe('useVirtualisedOptions', () => {
  it.each([
    { name: 'a small list', count: 3 },
    { name: 'a large list', count: LARGE_COUNT },
  ])('returns no options for $name when closed', ({ count }) => {
    const { options, virtualisedHeight } = renderVirtualisedOptions({
      count,
      isOpen: false,
    })

    expect(options).toEqual([])
    expect(virtualisedHeight).toBeUndefined()
  })

  describe('when the count is at the virtualisation threshold', () => {
    it('returns every option without virtualisation props', () => {
      const { options, virtualisedHeight } = renderVirtualisedOptions({
        count: VIRTUALISATION_THRESHOLD,
      })

      expect(options).toHaveLength(VIRTUALISATION_THRESHOLD)
      expect(options[0]).toEqual({ index: 0, optionProps: {} })
      expect(virtualisedHeight).toBeUndefined()
    })
  })

  describe('when the count is above the virtualisation threshold', () => {
    it('returns only a window of options', () => {
      const { options } = renderVirtualisedOptions({
        count: VIRTUALISATION_THRESHOLD + 1,
      })

      expect(options.length).toBeLessThan(VIRTUALISATION_THRESHOLD)
      expect(options[0].index).toBe(0)
    })

    it('describes the position of each option within the full set', () => {
      const { options } = renderVirtualisedOptions()

      expect(options[2].optionProps).toMatchObject({
        'aria-posinset': 3,
        'aria-setsize': LARGE_COUNT,
      })
    })

    it.each([
      { size: COMPONENT_SIZE.FORMS, optionHeight: 44 },
      { size: COMPONENT_SIZE.SMALL, optionHeight: 31 },
    ])(
      'lays out $size options at $optionHeight pixels',
      ({ size, optionHeight }) => {
        const { options, virtualisedHeight } = renderVirtualisedOptions({
          size,
        })

        expect(options[1].optionProps.style).toEqual({
          transform: `translateY(${optionHeight}px)`,
        })
        expect(virtualisedHeight).toBe(LARGE_COUNT * optionHeight)
      }
    )

    it('opens with the window around the highlighted option', () => {
      const highlightedIndex = 5000
      const indexes = getIndexes(renderVirtualisedOptions({ highlightedIndex }))

      expect(indexes).toContain(highlightedIndex)
      expect(isContiguous(indexes)).toBe(true)
    })

    it('keeps an option highlighted outside the window mounted', () => {
      const highlightedIndex = LARGE_COUNT - 1
      const { options } = renderThenHighlight(highlightedIndex)

      expect(options[0].index).toBe(0)
      expect(options.at(-1)).toMatchObject({
        index: highlightedIndex,
        optionProps: {
          style: { transform: `translateY(${highlightedIndex * 44}px)` },
        },
      })
    })

    it('keeps disabled options and their neighbours mounted', () => {
      const result = renderVirtualisedOptions({
        disabledIndexes: [0, 500, 501, LARGE_COUNT - 1],
      })
      const indexes = getIndexes(result)

      expect(indexes[0]).toBe(0)
      expect(indexes.filter((index) => index > 100)).toEqual([
        499,
        500,
        501,
        502,
        LARGE_COUNT - 2,
        LARGE_COUNT - 1,
      ])
      expect(result.options.at(-1)?.optionProps.style).toEqual({
        transform: `translateY(${(LARGE_COUNT - 1) * 44}px)`,
      })
    })

    it.each([
      { name: 'unset', highlightedIndex: -1 },
      { name: 'inside the window', highlightedIndex: 2 },
      { name: 'beyond the count', highlightedIndex: LARGE_COUNT },
    ])(
      'keeps a contiguous window when the highlight becomes $name',
      ({ highlightedIndex }) => {
        const indexes = getIndexes(renderThenHighlight(highlightedIndex))

        expect(indexes[0]).toBe(0)
        expect(isContiguous(indexes)).toBe(true)
      }
    )
  })
})
