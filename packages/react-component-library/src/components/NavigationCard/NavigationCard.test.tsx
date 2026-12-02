import { themeColor } from '@royalnavy/design-tokens'
import { IconHome } from '@royalnavy/icon-library'
import { tint } from 'polished'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'

import { NAVIGATION_CARD_COLOR } from './constants'
import { NavigationCard } from './index'

describe('NavigationCard', () => {
  it('renders the title from the supplied link', () => {
    render(<NavigationCard link={<a href="/library">File library</a>} />)

    expect(screen.getByRole('link', { name: 'File library' })).toHaveAttribute(
      'href',
      '/library'
    )
  })

  it('renders the optional description', () => {
    render(
      <NavigationCard
        link={<a href="/library">File library</a>}
        description="Browse and download all received files."
      />
    )

    expect(
      screen.getByText('Browse and download all received files.')
    ).toBeInTheDocument()
  })

  it('renders the icon panel when an icon is provided', () => {
    render(
      <NavigationCard
        link={<a href="/library">File library</a>}
        icon={<IconHome />}
      />
    )

    const panel = screen.getByTestId('navigation-card-icon')

    expect(panel).toBeInTheDocument()
    expect(panel.querySelector('svg')).toBeInTheDocument()
  })

  it('reserves an empty, transparent icon panel when no icon is provided', () => {
    render(<NavigationCard link={<a href="/library">File library</a>} />)

    const panel = screen.getByTestId('navigation-card-icon')

    expect(panel).toBeInTheDocument()
    expect(panel.querySelector('svg')).not.toBeInTheDocument()
    expect(panel).toHaveStyleRule('background-color', 'transparent')
  })

  it('renders a chevron affordance', () => {
    render(<NavigationCard link={<a href="/library">File library</a>} />)

    expect(screen.getByTestId('navigation-card-chevron')).toBeInTheDocument()
  })

  it('applies the injected custom class to the wrapper', () => {
    render(
      <NavigationCard
        className="example-class"
        link={<a href="/library">File library</a>}
      />
    )

    expect(screen.getByTestId('navigation-card').classList).toContain(
      'example-class'
    )
  })

  it('spreads arbitrary props onto the wrapper', () => {
    render(
      <NavigationCard
        data-arbitrary="arbitrary"
        link={<a href="/library">File library</a>}
      />
    )

    expect(screen.getByTestId('navigation-card')).toHaveAttribute(
      'data-arbitrary',
      'arbitrary'
    )
  })

  describe('when the link is clicked', () => {
    let onClickSpy: jest.Mock

    beforeEach(async () => {
      onClickSpy = jest.fn((event: React.MouseEvent) => event.preventDefault())

      render(
        <NavigationCard
          link={
            <a href="/library" onClick={onClickSpy}>
              File library
            </a>
          }
        />
      )

      await userEvent.click(screen.getByRole('link', { name: 'File library' }))
    })

    it('invokes the link handler', () => {
      expect(onClickSpy).toHaveBeenCalledTimes(1)
    })
  })

  it.each([
    [NAVIGATION_CARD_COLOR.ACTION],
    [NAVIGATION_CARD_COLOR.SUCCESS],
    [NAVIGATION_CARD_COLOR.WARNING],
    [NAVIGATION_CARD_COLOR.DANGER],
    [NAVIGATION_CARD_COLOR.NEUTRAL],
  ])('tints the icon panel with the %s colour', (cardColor) => {
    render(
      <NavigationCard
        color={cardColor}
        icon={<IconHome />}
        link={<a href="/library">File library</a>}
      />
    )

    expect(screen.getByTestId('navigation-card-icon')).toHaveStyleRule(
      'background-color',
      themeColor(cardColor, '100')
    )
  })

  it('derives the icon panel tint from a custom colour', () => {
    render(
      <NavigationCard
        color="#7b2cbf"
        icon={<IconHome />}
        link={<a href="/library">File library</a>}
      />
    )

    const panel = screen.getByTestId('navigation-card-icon')

    expect(panel).toHaveStyleRule('color', '#7b2cbf')
    expect(panel).toHaveStyleRule('background-color', tint(0.85, '#7b2cbf'))
  })

  it('derives the icon panel tint from a design token colour', () => {
    render(
      <NavigationCard
        color={themeColor('supa', '500')}
        icon={<IconHome />}
        link={<a href="/library">File library</a>}
      />
    )

    expect(screen.getByTestId('navigation-card-icon')).toHaveStyleRule(
      'background-color',
      `color-mix(in srgb, ${themeColor('neutral', 'white')} 85%, ${themeColor(
        'supa',
        '500'
      )})`
    )
  })

  it.each([
    ['without a fallback', 'var(--brand-colour)'],
    [
      'with a fallback containing commas',
      'var(--brand-colour, rgb(123, 44, 191))',
    ],
    ['with a nested fallback', 'var(--brand-colour, var(--accent, #7b2cbf))'],
  ])('mixes the icon panel tint from a CSS variable %s', (_, cardColor) => {
    render(
      <NavigationCard
        color={cardColor}
        icon={<IconHome />}
        link={<a href="/library">File library</a>}
      />
    )

    const panel = screen.getByTestId('navigation-card-icon')

    expect(panel).toHaveStyleRule('color', cardColor)
    expect(panel).toHaveStyleRule(
      'background-color',
      `color-mix(in srgb, ${themeColor('neutral', 'white')} 85%, ${cardColor})`
    )
  })
})
