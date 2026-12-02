import { themeColor, TypographyS } from '@royalnavy/design-tokens'
import React from 'react'

import {
  fireEvent,
  render,
  RenderResult,
  waitFor,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { COMPONENT_SIZE } from '../Forms'
import { BORDER_WIDTH } from '../../styled-components'
import { Autocomplete, AutocompleteOption } from '.'
import { TEXT_INPUT_INPUT_HEIGHT } from '../TextInput/partials/StyledInput'

function renderOptions(count: number) {
  return Array.from({ length: count }, (_, index) => (
    <AutocompleteOption
      key={`option-${index + 1}`}
      value={`option-${index + 1}`}
    >
      {`Option ${index + 1}`}
    </AutocompleteOption>
  ))
}

const ERROR_BOX_SHADOW = `0 0 0 ${
  BORDER_WIDTH[COMPONENT_SIZE.FORMS]
} ${themeColor('danger', '800')}`

describe('Autocomplete', () => {
  let onBlurSpy: jest.Mock
  let onChangeSpy: jest.Mock<void, [string | null]>
  let wrapper: RenderResult

  describe('when using the default prop values', () => {
    beforeEach(() => {
      const canShowFourthOption = false

      onBlurSpy = jest.fn()
      onChangeSpy = jest.fn<void, [string | null]>()

      wrapper = render(
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onBlur={onBlurSpy}
          onChange={onChangeSpy}
        >
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
          <AutocompleteOption value="three">Three</AutocompleteOption>
          {canShowFourthOption && (
            <AutocompleteOption value="four">Four</AutocompleteOption>
          )}
        </Autocomplete>
      )
    })

    it('sets the `aria-labelledby` attributes', () => {
      const labelId = wrapper.getByTestId('select-label').getAttribute('id')
      expect(wrapper.getByTestId('select')).toHaveAttribute(
        'aria-labelledby',
        labelId
      )
      expect(wrapper.getByTestId('select-input')).toHaveAttribute(
        'aria-labelledby',
        labelId
      )
    })

    it('sets the custom `id` of the input', () => {
      expect(wrapper.getByTestId('select-input')).toHaveAttribute(
        'id',
        'autocomplete-id'
      )
    })

    it('renders the label', () => {
      expect(wrapper.getByText('Label')).toBeInTheDocument()
    })

    it('sets the `htmlFor` of the label', () => {
      const expected = wrapper.getByTestId('select-input').getAttribute('id')

      expect(wrapper.getByTestId('select-label')).toHaveAttribute(
        'for',
        expected
      )
    })

    it('does not set the value', () => {
      expect(wrapper.getByTestId('select-input')).toHaveValue('')
    })

    it('does not display a clear button', () => {
      expect(wrapper.queryAllByTestId('select-clear-button')).toHaveLength(0)
    })

    it('does not display the items', () => {
      expect(wrapper.queryAllByTestId('select-option')).toHaveLength(0)
    })

    it('sets `aria-expanded` on the input wrapper to `false`', () => {
      expect(wrapper.getByTestId('select-input-wrapper')).toHaveAttribute(
        'aria-expanded',
        'false'
      )
    })

    describe('when the arrow button is clicked', () => {
      beforeEach(() => {
        return userEvent.click(wrapper.getByTestId('select-arrow-button'))
      })

      it('renders the label smaller', () => {
        expect(wrapper.getByText('Label')).toHaveStyleRule(
          'font-size',
          TypographyS
        )
      })

      it('focuses the input', () => {
        expect(wrapper.getByTestId('select-input')).toHaveFocus()
      })

      it('does not call `onBlur`', () => {
        expect(onBlurSpy).not.toHaveBeenCalled()
      })

      it('displays the items', () => {
        const options = wrapper.getAllByTestId('select-option')

        expect(options[0]).toHaveTextContent('One')
        expect(options[1]).toHaveTextContent('Two')
        expect(options[2]).toHaveTextContent('Three')
        expect(options).toHaveLength(3)
        expect(wrapper.container.querySelectorAll('strong')).toHaveLength(0)
      })

      it('sets `aria-expanded` on the input wrapper to `true`', () => {
        expect(wrapper.getByTestId('select-input-wrapper')).toHaveAttribute(
          'aria-expanded',
          'true'
        )
      })

      describe('and the second item is clicked', () => {
        beforeEach(() => {
          return userEvent.click(wrapper.getByText('Two'))
        })

        it('calls `onBlur`', () => {
          // This is called twice when an item is clicked on – this is due to
          // Downshift forcibly focusing the input when an item is clicked.
          expect(onBlurSpy).toHaveBeenCalled()
        })

        it('hides the items', () => {
          expect(wrapper.queryAllByTestId('select-option')).toHaveLength(0)
        })

        it('sets the value', () => {
          expect(wrapper.getByTestId('select-input')).toHaveValue('Two')
        })

        it('blurs the input', () => {
          expect(wrapper.getByTestId('select-input')).not.toHaveFocus()
        })

        it('calls the `onChange` callback', () => {
          expect(onChangeSpy).toHaveBeenCalledTimes(1)
          expect(onChangeSpy).toHaveBeenCalledWith('two')
        })

        it('focuses the toggle button', () => {
          expect(wrapper.getByTestId('select-arrow-button')).toHaveFocus()
        })

        describe('and the clear button is clicked', () => {
          beforeEach(() => {
            return userEvent.click(wrapper.getByTestId('select-clear-button'))
          })

          it('resets the value', () => {
            expect(wrapper.getByTestId('select-input')).toHaveValue('')
          })

          it('calls the `onChange` callback', () => {
            expect(onChangeSpy).toHaveBeenCalledWith(null)
          })
        })
      })
    })

    describe('when tabbing to the input', () => {
      beforeEach(() => {
        return userEvent.tab()
      })

      it('shows the items', () => {
        expect(wrapper.queryAllByTestId('select-option')).toHaveLength(3)
      })
    })

    describe('when clicking on the input', () => {
      beforeEach(() => {
        return userEvent.click(wrapper.getByTestId('select-input'))
      })

      it('shows the items', () => {
        expect(wrapper.queryAllByTestId('select-option')).toHaveLength(3)
      })
    })
  })

  describe('when the component is controlled with "One" selected', () => {
    const ControlledAutocomplete = () => {
      const [value, setValue] = React.useState<string | null>('one')

      return (
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onChange={(newValue) => setValue(newValue)}
          value={value}
        >
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
        </Autocomplete>
      )
    }

    beforeEach(() => {
      wrapper = render(<ControlledAutocomplete />)
    })

    it('has the value "One"', () => {
      expect(wrapper.getByTestId('select-input')).toHaveValue('One')
    })

    describe('when the menu is opened and the second item clicked', () => {
      beforeEach(async () => {
        await userEvent.click(wrapper.getByTestId('select-arrow-button'))
        return userEvent.click(wrapper.getByText('Two'))
      })

      it('has the value "Two"', () => {
        expect(wrapper.getByTestId('select-input')).toHaveValue('Two')
      })
    })

    describe('when the menu is opened and "tw" is typed into the input', () => {
      beforeEach(async () => {
        await userEvent.clear(wrapper.getByTestId('select-input'))
        await userEvent.type(wrapper.getByTestId('select-input'), 'tw')
      })

      it('has filters the options', () => {
        expect(wrapper.getByRole('option')).toHaveTextContent('Two')
      })

      it('has wraps the match characters in a <strong> element', () => {
        expect(wrapper.getByRole('option')).toContainHTML(
          '<strong>Tw</strong>o'
        )
      })
    })
  })

  describe('when the component is uncontrolled with "One" selected', () => {
    beforeEach(() => {
      wrapper = render(
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onChange={jest.fn()}
          initialValue="one"
        >
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
        </Autocomplete>
      )
    })

    it('has the value "One"', () => {
      expect(wrapper.getByTestId('select-input')).toHaveValue('One')
    })

    describe('when the menu is opened and the second item clicked', () => {
      beforeEach(async () => {
        await userEvent.click(wrapper.getByTestId('select-arrow-button'))
        return userEvent.click(wrapper.getByText('Two'))
      })

      it('has the value "Two"', () => {
        expect(wrapper.getByTestId('select-input')).toHaveValue('Two')
      })
    })
  })

  describe('when options are added after the initial render', () => {
    beforeEach(() => {
      wrapper = render(
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onChange={jest.fn()}
          value="one"
        >
          <>{}</>
        </Autocomplete>
      )
      wrapper.rerender(
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onChange={jest.fn()}
          value="one"
        >
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
        </Autocomplete>
      )
      return userEvent.click(wrapper.getByTestId('select-arrow-button'))
    })

    it('displays the items', () => {
      const options = wrapper.getAllByTestId('select-option')

      expect(options[0]).toHaveTextContent('One')
      expect(options[1]).toHaveTextContent('Two')
      expect(options).toHaveLength(2)
    })

    it('has the correct value', () => {
      expect(wrapper.getByTestId('select-input')).toHaveValue('One')
    })
  })

  describe('when options are added while the menu is open', () => {
    beforeEach(async () => {
      wrapper = render(
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onChange={jest.fn()}
          value="one"
        >
          <>{}</>
        </Autocomplete>
      )

      await userEvent.click(wrapper.getByTestId('select-arrow-button'))

      wrapper.rerender(
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onChange={jest.fn()}
          value="one"
        >
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
        </Autocomplete>
      )
    })

    it('displays the items', () => {
      const options = wrapper.getAllByTestId('select-option')

      expect(options[0]).toHaveTextContent('One')
      expect(options[1]).toHaveTextContent('Two')
      expect(options).toHaveLength(2)
    })

    it('has the correct value', () => {
      expect(wrapper.getByTestId('select-input')).toHaveValue('One')
    })
  })

  describe('when the default `id` is used and the arrow button is clicked', () => {
    let initialId: string

    beforeEach(() => {
      wrapper = render(
        <Autocomplete label="Label" value="two">
          <AutocompleteOption value="one">One</AutocompleteOption>
        </Autocomplete>
      )
      initialId = wrapper.getByTestId('select-input').id
      return userEvent.click(wrapper.getByTestId('select-arrow-button'))
    })

    it('does not generate a new `id`', () => {
      expect(wrapper.getByTestId('select-input')).toHaveAttribute(
        'id',
        initialId
      )
    })
  })

  describe('when `size` is small', () => {
    beforeEach(() => {
      wrapper = render(
        <Autocomplete initialIsOpen label="Label" size={COMPONENT_SIZE.SMALL}>
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
        </Autocomplete>
      )
    })

    it('renders the input at the small height', () => {
      expect(wrapper.getByTestId('select-input')).toHaveStyleRule(
        'height',
        TEXT_INPUT_INPUT_HEIGHT[COMPONENT_SIZE.SMALL]
      )
    })

    it('renders the options at the small height', () => {
      expect(wrapper.getAllByTestId('select-option')[0]).toHaveStyle({
        height: TEXT_INPUT_INPUT_HEIGHT[COMPONENT_SIZE.SMALL],
      })
    })

    describe('and text with no matches is entered', () => {
      beforeEach(async () => {
        await userEvent.type(wrapper.getByTestId('select-input'), 'xyz')
      })

      it('renders the no results message at the small height', () => {
        expect(wrapper.getByTestId('autocomplete-no-results')).toHaveStyleRule(
          'height',
          TEXT_INPUT_INPUT_HEIGHT[COMPONENT_SIZE.SMALL]
        )
      })
    })
  })

  describe('when `value` is set to a valid value', () => {
    beforeEach(() => {
      wrapper = render(
        <Autocomplete label="Label" value="two">
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
          <AutocompleteOption value="three">Three</AutocompleteOption>
        </Autocomplete>
      )
    })

    it('sets the value', () => {
      expect(wrapper.getByTestId('select-input')).toHaveValue('Two')
    })

    it('shows a clear button', () => {
      expect(wrapper.getByTestId('select-clear-button')).toBeInTheDocument()
    })
  })

  describe('when `value` and hideClearButton are set', () => {
    beforeEach(() => {
      wrapper = render(
        <Autocomplete label="Label" value="two" hideClearButton>
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
          <AutocompleteOption value="three">Three</AutocompleteOption>
        </Autocomplete>
      )
    })

    it('does not show a clear button', () => {
      expect(
        wrapper.queryByTestId('select-clear-button')
      ).not.toBeInTheDocument()
    })
  })

  describe('when an option has `badges`', () => {
    beforeEach(() => {
      wrapper = render(
        <Autocomplete id="autocomplete-id" label="Label">
          <AutocompleteOption badges={[1, { label: 'New' }]} value="one">
            One
          </AutocompleteOption>
        </Autocomplete>
      )

      return userEvent.click(wrapper.getByTestId('select-input'))
    })

    it('displays the badges in array order', () => {
      const badges = wrapper.queryAllByTestId('select-badge')
      expect(badges).toHaveLength(2)
      expect(badges[0]).toHaveTextContent('1')
      expect(badges[1]).toHaveTextContent('New')
    })
  })

  describe('when the `isInvalid` prop is set', () => {
    beforeEach(() => {
      onBlurSpy = jest.fn()
      onChangeSpy = jest.fn<void, [string | null]>()

      wrapper = render(
        <Autocomplete
          id="autocomplete-id"
          label="Label"
          onBlur={onBlurSpy}
          onChange={onChangeSpy}
          isInvalid
        >
          <AutocompleteOption value="one">One</AutocompleteOption>
        </Autocomplete>
      )
    })

    it('has an error border', () => {
      expect(wrapper.getByTestId('select-outer-wrapper')).toHaveStyleRule(
        'box-shadow',
        ERROR_BOX_SHADOW
      )
    })

    describe('when the input is focused and blurred', () => {
      beforeEach(async () => {
        await userEvent.click(wrapper.getByTestId('select-input'))
        await userEvent.tab()
      })

      it('still has an error border', () => {
        return waitFor(() => {
          expect(wrapper.getByTestId('select-outer-wrapper')).toHaveStyleRule(
            'box-shadow',
            ERROR_BOX_SHADOW
          )
        })
      })
    })
  })

  describe.each(['invalid', null])('when `value` is set to `%s`', (value) => {
    beforeEach(() => {
      wrapper = render(
        <Autocomplete label="Label" value={value}>
          <AutocompleteOption value="one">One</AutocompleteOption>
          <AutocompleteOption value="two">Two</AutocompleteOption>
          <AutocompleteOption value="three">Three</AutocompleteOption>
        </Autocomplete>
      )
    })

    it('does not set the value', () => {
      expect(wrapper.getByTestId('select-input')).toHaveValue('')
    })
  })

  describe('when there are more options than the virtualisation threshold', () => {
    beforeEach(async () => {
      onChangeSpy = jest.fn<void, [string | null]>()

      wrapper = render(
        <Autocomplete label="Label" onChange={onChangeSpy}>
          {renderOptions(1000)}
        </Autocomplete>
      )

      await userEvent.click(wrapper.getByTestId('select-input'))
    })

    it('renders only the options in view', () => {
      expect(wrapper.getAllByTestId('select-option').length).toBeLessThan(50)
      expect(wrapper.getByText('Option 1')).toBeInTheDocument()
      expect(wrapper.queryByText('Option 1000')).not.toBeInTheDocument()
    })

    it('describes the position of each option within the full list', () => {
      const option = wrapper.getByRole('option', { name: 'Option 3' })

      expect(option).toHaveAttribute('aria-posinset', '3')
      expect(option).toHaveAttribute('aria-setsize', '1000')
    })

    describe('and the filter matches more options than the threshold', () => {
      beforeEach(async () => {
        await userEvent.type(wrapper.getByTestId('select-input'), '1')
      })

      it('renders only the matching options in view', () => {
        expect(wrapper.getAllByTestId('select-option').length).toBeLessThan(50)
        expect(
          wrapper.getByRole('option', { name: 'Option 1' })
        ).toHaveAttribute('aria-setsize', '272')
      })
    })

    describe('and the filter matches fewer options than the threshold', () => {
      beforeEach(async () => {
        await userEvent.type(wrapper.getByTestId('select-input'), '99')
      })

      it('renders every matching option', () => {
        expect(wrapper.getAllByTestId('select-option')).toHaveLength(19)
        expect(
          wrapper.getByRole('option', { name: 'Option 99' })
        ).not.toHaveAttribute('aria-setsize')
      })
    })

    describe('and the list is scrolled', () => {
      beforeEach(() => {
        fireEvent.scroll(wrapper.getByTestId('select-options'), {
          target: { scrollTop: 22000 },
        })
      })

      it('renders the options at the new position', () => {
        expect(wrapper.getByText('Option 501')).toBeInTheDocument()
        expect(wrapper.queryByText('Option 1')).not.toBeInTheDocument()
      })

      describe('and an option is clicked', () => {
        beforeEach(async () => {
          await userEvent.click(wrapper.getByText('Option 501'))
        })

        it('sets the value', () => {
          expect(wrapper.getByTestId('select-input')).toHaveValue('Option 501')
        })

        it('calls the `onChange` callback', () => {
          expect(onChangeSpy).toHaveBeenCalledWith('option-501')
        })
      })
    })
  })
})
