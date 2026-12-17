import React from 'react'
import styled from 'styled-components'
import { render, RenderResult } from '@testing-library/react'
import 'jest-styled-components'

import {
  AnimationTiming,
  BreakpointSize,
  ColorGroup,
  ColorShade,
  darkTheme,
  getColorVariables,
  isDarkColorMode,
  lightTheme,
  selectors,
  ShadowWeight,
  Spacing,
  TypographySize,
  ZIndexGroup,
} from '..'

const {
  mediaQuery,
  mq,
  spacing,
  breakpoint,
  animation,
  color,
  fontSize,
  shadow,
  zIndex,
  colorByMode,
  darkModeColor,
  themeColor,
} = selectors

let wrapper: RenderResult

describe('mediaQuery / mq', () => {
  describe('with invalid breakpoints', () => {
    it('throws an error', () => {
      expect(() => {
        // @ts-ignore
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        mq({ gte: 'foo', lt: 'bar' })`
          background-color: white;
        `
      }).toThrow(/Invalid breakpoints/)
    })
  })

  describe('with valid breakpoints', () => {
    const StyledComponent = styled.div`
      background-color: white;
      font-size: initial;

      ${mediaQuery({ gte: 'xs' })`
        background-color: blue;
        padding: ${spacing('2')};
      `}

      ${mq({ gte: 's', lt: 'm' })`
        background-color: green;
        padding: ${spacing('4')};
      `}

      ${mq({ gte: 'l', lt: 'xl', media: '' })`
        background-color: black;
        padding: ${spacing('6')};
      `}
    `

    beforeEach(() => {
      wrapper = render(<StyledComponent data-testid="test-element" />)
    })

    it('snapshot test', () => {
      // NOTE: We usually advise against snapshot testing
      const { container } = wrapper
      expect(container.firstChild).toMatchSnapshot()
    })

    it('should set styles correctly for each breakpoint', () => {
      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'background-color',
        'white'
      )

      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'background-color',
        'blue',
        {
          media: 'only screen and (min-width: 576px)',
        }
      )

      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'padding',
        '0.25rem',
        {
          media: 'only screen and (min-width: 576px)',
        }
      )

      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'background-color',
        'green',
        {
          media: 'only screen and (min-width: 768px) and (max-width: 1024px)',
        }
      )

      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'padding',
        '0.5rem',
        {
          media: 'only screen and (min-width: 768px) and (max-width: 1024px)',
        }
      )

      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'background-color',
        'black',
        {
          media: '(min-width: 1200px) and (max-width: 1400px)',
        }
      )

      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'padding',
        '0.75rem',
        {
          media: '(min-width: 1200px) and (max-width: 1400px)',
        }
      )
    })
  })
})

describe('breakpoint', () => {
  describe('when the breakpoint is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => breakpoint('invalid' as BreakpointSize)).toThrow(
        'Invalid breakpoint token'
      )
    })
  })

  describe('when the breakpoint is valid', () => {
    const StyledComponent = styled.div`
      @media only screen and (min-width: ${breakpoint('xs').breakpoint}) {
        font-size: 14px;
      }
    `

    beforeEach(() => {
      wrapper = render(<StyledComponent data-testid="test-element" />)
    })

    it('should set styles correctly', () => {
      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'font-size',
        '14px',
        {
          media: 'only screen and (min-width: 576px)',
        }
      )
    })
  })
})

describe('animation', () => {
  describe('when the index is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => animation('invalid' as AnimationTiming)).toThrow(
        'Invalid animation token'
      )
    })
  })

  describe('when the index is valid', () => {
    const StyledComponent = styled.div`
      transition: opacity ${animation('default')} linear;
    `

    beforeEach(() => {
      wrapper = render(<StyledComponent data-testid="test-element" />)
    })

    it('should set styles correctly', () => {
      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'transition',
        'opacity 0.2s linear'
      )
    })
  })
})

describe('color', () => {
  describe('when the group is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => color('invalid' as ColorGroup, '400')).toThrow(
        'Invalid color token'
      )
    })
  })

  describe('when the shade is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => color('action', 'invalid' as ColorShade)).toThrow(
        'Invalid color token'
      )
    })
  })

  describe('when the group and shade are valid', () => {
    const StyledComponent = styled.div`
      color: ${color('neutral', '100')};
    `

    it('should set styles correctly', () => {
      wrapper = render(<StyledComponent data-testid="test-element" />)

      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'color',
        '#e2e9ee'
      )
    })
  })
})

describe('themeColor', () => {
  describe('when no theme is provided', () => {
    it('returns a prefixed CSS variable with the light value as fallback', () => {
      expect(themeColor('action', '500')).toBe(
        'var(--rn-color-action-500, #3a8fdd)'
      )
    })
  })

  describe('when a theme is provided', () => {
    it('returns the concrete value from that theme', () => {
      expect(themeColor('neutral', 'white', darkTheme)).toBe(
        color('neutral', 'white', darkTheme)
      )
    })
  })
})

describe.each([
  ['lightTheme', lightTheme],
  ['darkTheme', darkTheme],
])('%s', (_, theme) => {
  it('only holds plain objects, so server components can pass it as a prop', () => {
    Object.values(theme).forEach((tokens) => {
      expect(tokens).not.toHaveProperty('default')
    })
  })
})

describe('darkModeColor', () => {
  it('returns the dark CSS variable with the light value as fallback', () => {
    expect(darkModeColor('neutral', '000', 'transparent')).toBe(
      'var(--rn-color-dark-neutral-000, transparent)'
    )
  })
})

describe('colorByMode', () => {
  it('returns the dark shade with the themed light shade as fallback', () => {
    expect(colorByMode('action', '500', '400')).toBe(
      'var(--rn-color-dark-action-400, var(--rn-color-action-500, #3a8fdd))'
    )
  })
})

describe('isDarkColorMode', () => {
  it.each([
    [undefined, false],
    [darkTheme, false],
    [{ ...darkTheme, colorMode: 'light' as const }, false],
    [{ ...darkTheme, colorMode: 'dark' as const }, true],
  ])('returns the expected value for %#', (theme, expected) => {
    expect(isDarkColorMode(theme)).toBe(expected)
  })
})

describe('getColorVariables', () => {
  it('declares a prefixed variable for every colour token', () => {
    expect(getColorVariables()).toMatchObject({
      '--rn-color-action-500': '#3a8fdd',
      '--rn-color-neutral-white': '#ffffff',
    })
  })

  it('only declares the dark variables for a dark theme', () => {
    const darkVariable = '--rn-color-dark-action-400'

    expect(getColorVariables()).not.toHaveProperty(darkVariable)
    expect(getColorVariables(darkTheme)).toHaveProperty(
      darkVariable,
      color('action', '400', darkTheme)
    )
  })

  it('uses the values from the provided theme', () => {
    expect(getColorVariables(darkTheme)['--rn-color-neutral-white']).toBe(
      color('neutral', 'white', darkTheme)
    )
  })
})

describe('fontSize', () => {
  describe('when the size is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => fontSize('invalid' as TypographySize)).toThrow(
        'Invalid typography token'
      )
    })
  })

  describe('when the size is valid', () => {
    const StyledComponent = styled.div`
      font-size: ${fontSize('xs')};
    `

    beforeEach(() => {
      wrapper = render(<StyledComponent data-testid="test-element" />)
    })

    it('should set styles correctly', () => {
      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'font-size',
        '0.625rem'
      )
    })
  })
})

describe('shadow', () => {
  describe('when the weight is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => shadow('invalid' as ShadowWeight)).toThrow(
        'Invalid shadow token'
      )
    })
  })

  describe('when the weight is valid', () => {
    const StyledComponent = styled.div`
      box-shadow: ${shadow('0')};
    `

    beforeEach(() => {
      wrapper = render(<StyledComponent data-testid="test-element" />)
    })

    it('should set styles correctly', () => {
      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'box-shadow',
        '0 0 0 transparent'
      )
    })
  })
})

describe('spacing', () => {
  describe('when the spacing value is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => spacing('invalid' as Spacing)).toThrow(
        'Invalid spacing token'
      )
    })
  })

  describe('when the value is valid', () => {
    const StyledComponent = styled.div`
      padding: ${spacing('4')};
    `

    beforeEach(() => {
      wrapper = render(<StyledComponent data-testid="test-element" />)
    })

    it('should set styles correctly', () => {
      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'padding',
        '0.5rem'
      )
    })
  })
})

describe('zIndex', () => {
  describe('when the group is invalid', () => {
    it('throws a friendly error', () => {
      expect(() => zIndex('invalid' as ZIndexGroup, 1)).toThrow(
        'Invalid z-index token'
      )
    })
  })

  describe('when the group and offset are valid', () => {
    const StyledComponent = styled.div`
      z-index: ${zIndex('overlay', 1)};
    `

    beforeEach(() => {
      wrapper = render(<StyledComponent data-testid="test-element" />)
    })

    it('should set styles correctly', () => {
      expect(wrapper.getByTestId('test-element')).toHaveStyleRule(
        'z-index',
        '6001'
      )
    })
  })
})
