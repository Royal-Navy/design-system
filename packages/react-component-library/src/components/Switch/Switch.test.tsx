import React from 'react'

import { render, RenderResult } from '@testing-library/react'
import { color } from '@royalnavy/design-tokens'

import { Switch, SwitchOption, SWITCH_OPTION_VARIANT } from '.'
import { SwitchOptionVariantType } from './SwitchOption'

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
        color('action', '600')
      )
    })

    describe('when the selected option is changed', () => {
      beforeEach(() => {
        wrapper.getByText('Option 1').click()
      })

      it('should set the value', () => {
        expect(wrapper.getByText('Option 1')).toHaveStyleRule(
          'background-color',
          color('action', '600')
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

  describe.each<[SwitchOptionVariantType, string, string]>([
    [
      SWITCH_OPTION_VARIANT.SUCCESS,
      color('success', '800'),
      color('neutral', 'white'),
    ],
    [
      SWITCH_OPTION_VARIANT.WARNING,
      color('warning', '300'),
      color('warning', '800'),
    ],
    [
      SWITCH_OPTION_VARIANT.NEUTRAL,
      color('neutral', '500'),
      color('neutral', 'white'),
    ],
  ])(
    'when the selected option has the %s variant',
    (variant, background, text) => {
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
    }
  )
})
