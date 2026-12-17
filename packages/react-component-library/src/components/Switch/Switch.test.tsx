import React from 'react'

import { render, RenderResult, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { color, colorByMode, themeColor } from '@royalnavy/design-tokens'
import { css } from 'styled-components'

import { Switch, SwitchOption, SWITCH_OPTION_VARIANT } from '.'
import { SwitchOptionVariantType } from './SwitchOption'
import { StyledLegend } from './partials/StyledLegend'

describe('Switch', () => {
  let wrapper: RenderResult
  let onChangeSpy: (event: React.FormEvent<HTMLInputElement>) => void

  describe('when all props are specified', () => {
    beforeEach(() => {
      onChangeSpy = jest.fn()

      wrapper = render(
        <Switch
          className="custom-class"
          data-arbitrary="arbitrary"
          label="Switch label"
          name="switch-name"
          onChange={onChangeSpy}
          value="3"
        >
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
          <SwitchOption label="Option 3" value="3" />
        </Switch>
      )
    })

    it('should spread arbitrary props', () => {
      expect(wrapper.getByTestId('switch')).toHaveAttribute(
        'data-arbitrary',
        'arbitrary'
      )
    })

    it('should drill the custom CSS class', () => {
      expect(wrapper.getByTestId('switch').classList).toContain('custom-class')
    })

    it('should render the label', () => {
      expect(wrapper.getByText('Switch label')).toBeInTheDocument()
    })

    it('should set the name', () => {
      const switchInputs = wrapper.getAllByTestId('switch-input')
      expect(switchInputs[0].getAttribute('name')).toEqual('switch-name')
      expect(switchInputs[1].getAttribute('name')).toEqual('switch-name')
      expect(switchInputs[2].getAttribute('name')).toEqual('switch-name')
    })

    it('should render 3 options', () => {
      expect(wrapper.getByText('Option 1')).toBeInTheDocument()
      expect(wrapper.getByText('Option 2')).toBeInTheDocument()
      expect(wrapper.getByText('Option 3')).toBeInTheDocument()
      expect(wrapper.getAllByTestId('switch-input')).toHaveLength(3)
    })

    it('should set the value', () => {
      expect(wrapper.getByText('Option 3')).toHaveStyleRule(
        'background-color',
        themeColor('action', '600')
      )
    })

    describe('when the selected option is changed', () => {
      beforeEach(() => {
        wrapper.getByText('Option 1').click()
      })

      it('should set the value', () => {
        expect(wrapper.getByText('Option 1')).toHaveStyleRule(
          'background-color',
          themeColor('action', '600')
        )
      })

      it('should call the onClick callback', () => {
        expect(onChangeSpy).toHaveBeenCalledTimes(1)
      })
    })
  })

  describe('when minimal props are specified', () => {
    beforeEach(() => {
      wrapper = render(
        <Switch name="switch-name">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
          <SwitchOption label="Option 3" value="3" />
        </Switch>
      )
    })

    it('should not render the label', () => {
      expect(wrapper.queryAllByTestId('switch-legend')).toHaveLength(0)
    })
  })

  describe('when the component is disabled', () => {
    beforeEach(() => {
      onChangeSpy = jest.fn()

      wrapper = render(
        <Switch name="switch-name" isDisabled onChange={onChangeSpy}>
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
          <SwitchOption label="Option 3" value="3" />
        </Switch>
      )
    })

    it('should not invoke the onChange handler when an option is clicked', () => {
      wrapper.getByText('Option 1').click()
      expect(onChangeSpy).not.toHaveBeenCalled()
    })
  })

  describe('when the component has a falsey child', () => {
    beforeEach(() => {
      const showThird = false

      wrapper = render(
        <Switch name="switch-name">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
          {showThird && <SwitchOption label="Option 3" value="3" />}
        </Switch>
      )
    })

    it('should not render the third option', () => {
      expect(wrapper.queryByText('Option 3')).not.toBeInTheDocument()
    })
  })

  it('should use a lighter invalid legend in dark mode', () => {
    wrapper = render(
      <Switch isInvalid label="Legend" name="switch-name">
        <SwitchOption label="Option 1" value="1" />
      </Switch>
    )

    expect(wrapper.getByTestId('switch-legend').parentElement).toHaveStyleRule(
      'color',
      colorByMode('danger', '800', '900'),
      {
        modifier: css`
          ${StyledLegend}
        `,
      }
    )
  })

  describe.each<[SwitchOptionVariantType, string, string, string, string]>([
    [
      SWITCH_OPTION_VARIANT.TERTIARY,
      themeColor('neutral', 'white'),
      colorByMode('action', '600', '400'),
      themeColor('action', '500'),
      themeColor('action', '100'),
    ],
    [
      SWITCH_OPTION_VARIANT.DANGER,
      themeColor('danger', '700'),
      color('neutral', 'white'),
      themeColor('danger', '700'),
      themeColor('danger', '100'),
    ],
    [
      SWITCH_OPTION_VARIANT.SUCCESS,
      themeColor('success', '800'),
      color('neutral', 'white'),
      colorByMode('success', '800', '900'),
      themeColor('success', '100'),
    ],
    [
      SWITCH_OPTION_VARIANT.WARNING,
      themeColor('warning', '300'),
      themeColor('warning', '800'),
      colorByMode('warning', '800', '700'),
      themeColor('warning', '100'),
    ],
    [
      SWITCH_OPTION_VARIANT.NEUTRAL,
      colorByMode('neutral', '500', '200'),
      color('neutral', 'white'),
      themeColor('neutral', '500'),
      themeColor('neutral', '100'),
    ],
  ])(
    'when the selected option has the %s variant',
    (variant, background, text, focus, halo) => {
      beforeEach(() => {
        wrapper = render(
          <Switch name="switch-name" value="1">
            <SwitchOption label="Option 1" value="1" variant={variant} />
            <SwitchOption label="Option 2" value="2" variant={variant} />
          </Switch>
        )
      })

      it('should style the selected option with the variant colours', () => {
        const option = wrapper.getByText('Option 1')

        expect(option).toHaveStyleRule('background-color', background)
        expect(option).toHaveStyleRule('color', text)
      })

      it('should not style the unselected option with the variant colours', () => {
        expect(wrapper.getByText('Option 2')).not.toHaveStyleRule(
          'background-color',
          background
        )
      })

      it('should raise the focused unselected option above the selected option', () => {
        expect(wrapper.getByText('Option 1')).toHaveStyleRule('z-index', '1')
        expect(wrapper.getByText('Option 2')).toHaveStyleRule('z-index', '2', {
          modifier: ':focus-within',
        })
      })

      it('should keep the option stacking inside the Switch', () => {
        expect(wrapper.getByTestId('switch')).toHaveStyleRule('z-index', '0')
      })

      it('should focus the unselected option with the variant colour', () => {
        expect(wrapper.getByText('Option 2')).toHaveStyleRule(
          '--switch-focus-color',
          focus
        )
        expect(wrapper.getByText('Option 2')).toHaveStyleRule(
          '--switch-focus-halo-color',
          halo
        )
        expect(wrapper.getByText('Option 2')).toHaveStyleRule(
          'border-color',
          'var(--switch-focus-color)',
          { modifier: ':focus-within' }
        )
      })
    }
  )

  it.each([null, 'unknown'])(
    'should render a disabled option whose variant is %s',
    (variant) => {
      render(
        <Switch name="switch-name" value="1">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption
            label="Option 2"
            value="2"
            variant={variant as SwitchOptionVariantType}
            isDisabled
          />
        </Switch>
      )

      expect(screen.getByRole('radio', { name: 'Option 2' })).toBeDisabled()
    }
  )

  describe('accessibility', () => {
    it('should name the radio group with the label', () => {
      render(
        <Switch name="switch-name" label="Rating" value="2">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
        </Switch>
      )

      expect(
        screen.getByRole('radiogroup', { name: 'Rating' })
      ).toBeInTheDocument()
    })

    it('should name the radio group with aria-label when there is no label', () => {
      render(
        <Switch name="switch-name" aria-label="Rating for Fire">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
        </Switch>
      )

      expect(
        screen.getByRole('radiogroup', { name: 'Rating for Fire' })
      ).toBeInTheDocument()
    })

    it('should expose each option as a radio with its checked state', () => {
      render(
        <Switch name="switch-name" value="2">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
        </Switch>
      )

      expect(screen.getByRole('radio', { name: 'Option 1' })).not.toBeChecked()
      expect(screen.getByRole('radio', { name: 'Option 2' })).toBeChecked()
    })

    it('should select an option when its radio is clicked', async () => {
      const user = userEvent.setup()

      render(
        <Switch name="switch-name" value="1">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
        </Switch>
      )

      await user.click(screen.getByRole('radio', { name: 'Option 2' }))

      expect(screen.getByRole('radio', { name: 'Option 2' })).toBeChecked()
    })

    it('should have a single tab stop', async () => {
      const user = userEvent.setup()

      render(
        <>
          <Switch name="switch-name" value="2">
            <SwitchOption label="Option 1" value="1" />
            <SwitchOption label="Option 2" value="2" />
            <SwitchOption label="Option 3" value="3" />
          </Switch>
          <button type="button">After</button>
        </>
      )

      await user.tab()
      expect(screen.getByRole('radio', { name: 'Option 2' })).toHaveFocus()

      await user.tab()
      expect(screen.getByRole('button', { name: 'After' })).toHaveFocus()
    })

    it('should select an option with the Enter key', async () => {
      const user = userEvent.setup()

      render(
        <Switch name="switch-name">
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
        </Switch>
      )

      screen.getByRole('radio', { name: 'Option 2' }).focus()
      await user.keyboard('{Enter}')

      expect(screen.getByRole('radio', { name: 'Option 2' })).toBeChecked()
    })
  })

  describe('when isFullWidth is set', () => {
    it('should stretch the options to fill the width', () => {
      render(
        <Switch name="switch-name" isFullWidth>
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
        </Switch>
      )

      expect(screen.getByRole('radiogroup')).toHaveStyle({
        display: 'flex',
        width: '100%',
      })
      expect(screen.getByText('Option 1')).toHaveStyle({ flex: '1 1 0' })
    })
  })

  describe('when the Switch is disabled with a primary option selected', () => {
    it('should keep the existing greyed out style', () => {
      render(
        <Switch name="switch-name" value="1" isDisabled>
          <SwitchOption label="Option 1" value="1" />
          <SwitchOption label="Option 2" value="2" />
        </Switch>
      )

      const option = screen.getByText('Option 1')

      expect(option).toHaveStyleRule(
        'background-color',
        themeColor('neutral', '100')
      )
      expect(option).not.toHaveStyleRule('opacity', '0.6')
    })
  })

  describe.each<[SwitchOptionVariantType, string]>([
    [SWITCH_OPTION_VARIANT.DANGER, themeColor('danger', '700')],
    [SWITCH_OPTION_VARIANT.SUCCESS, themeColor('success', '800')],
    [SWITCH_OPTION_VARIANT.WARNING, themeColor('warning', '300')],
    [SWITCH_OPTION_VARIANT.NEUTRAL, colorByMode('neutral', '500', '200')],
  ])(
    'when the Switch is disabled with a %s option selected',
    (variant, background) => {
      beforeEach(() => {
        render(
          <Switch name="switch-name" value="1" isDisabled>
            <SwitchOption label="Option 1" value="1" variant={variant} />
            <SwitchOption label="Option 2" value="2" />
          </Switch>
        )
      })

      it('should keep the variant colour of the selected option', () => {
        const option = screen.getByText('Option 1')

        expect(option).toHaveStyleRule('background-color', background)
        expect(option).toHaveStyleRule('opacity', '0.6')
        expect(screen.getByRole('radio', { name: 'Option 1' })).toBeDisabled()
      })

      it('should keep the variant colour when hovered', () => {
        expect(screen.getByText('Option 1')).toHaveStyleRule(
          'background-color',
          background,
          { modifier: '&&&:hover' }
        )
      })
    }
  )
})
