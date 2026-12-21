import React from 'react'
import {
  IconAgriculture,
  IconAnchor,
  IconBrightnessAuto,
  IconRemove,
} from '@royalnavy/icon-library'
import { StoryFn, Meta } from '@storybook/react-webpack5'
import { styled } from 'styled-components'

import { Autocomplete, AutocompleteOption } from './index'
import { COMPONENT_SIZE } from '../Forms'

export default {
  component: Autocomplete,
  title: 'Components/Autocomplete',
  parameters: {
    actions: { argTypesRegex: '^on.*' },
  },
  args: {
    label: 'Some label',
  },
  argTypes: {
    hideClearButton: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: Object.values(COMPONENT_SIZE),
    },
  },
} as Meta<typeof Autocomplete>

const StyledWrapper = styled.div<{ $isDisabled?: boolean }>`
  height: ${({ $isDisabled }) => ($isDisabled ? 'initial' : '18rem')};
  max-width: 20rem;
`

const MANY_OPTIONS = Array.from({ length: 10000 }, (_, index) => ({
  text: `Option ${index + 1}`,
  value: `option-${index + 1}`,
}))

const Template: StoryFn<typeof Autocomplete> = (args) => (
  <StyledWrapper $isDisabled={args.isDisabled}>
    <Autocomplete {...args}>
      <AutocompleteOption value="one">One</AutocompleteOption>
      <AutocompleteOption value="two">Two</AutocompleteOption>
      <AutocompleteOption value="three">Three</AutocompleteOption>
      <AutocompleteOption value="long">
        This is a really, really long select option label that overflows the
        container when selected
      </AutocompleteOption>
    </Autocomplete>
  </StyledWrapper>
)

const TemplateWithIconsAndBadges: StoryFn<typeof Autocomplete> = (args) => (
  <StyledWrapper $isDisabled={args.isDisabled}>
    <Autocomplete {...args}>
      <AutocompleteOption badge={100} icon={<IconAnchor />} value="one">
        One
      </AutocompleteOption>
      <AutocompleteOption
        badges={[
          { label: 12, colorVariant: 'faded' },
          { label: 'New', color: 'success', colorVariant: 'solid' },
        ]}
        icon={<IconAnchor />}
        value="multiple badges"
      >
        Multiple badges
      </AutocompleteOption>
      <AutocompleteOption badge={110} icon={<IconRemove />} value="two">
        Two
      </AutocompleteOption>
      <AutocompleteOption badge={111} icon={<IconAgriculture />} value="three">
        Three
      </AutocompleteOption>
      <AutocompleteOption
        badge={112}
        icon={<IconBrightnessAuto />}
        value="four"
      >
        Four
      </AutocompleteOption>
    </Autocomplete>
  </StyledWrapper>
)

export const Default = Template.bind({})

export const Disabled = Template.bind({})
Disabled.args = {
  isDisabled: true,
}

export const NoClearButton = Template.bind({})
NoClearButton.args = {
  hideClearButton: true,
  initialValue: 'two',
}

export const Open = Template.bind({})
Open.args = {
  initialIsOpen: true,
}

export const Error = Template.bind({})
Error.args = {
  isInvalid: true,
}

export const Value = Template.bind({})
Value.args = {
  initialValue: 'two',
}

export const IconsAndBadges = TemplateWithIconsAndBadges.bind({})

export const Small = Template.bind({})
Small.args = {
  size: COMPONENT_SIZE.SMALL,
}

const StyledBottomRightWrapper = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
  padding: 2rem;
`

export const AutoPositioning: StoryFn<typeof Autocomplete> = (args) => (
  <StyledBottomRightWrapper>
    <Autocomplete {...args}>
      <AutocompleteOption value="one">One</AutocompleteOption>
      <AutocompleteOption value="two">Two</AutocompleteOption>
      <AutocompleteOption value="three">Three</AutocompleteOption>
      <AutocompleteOption value="four">Four</AutocompleteOption>
    </Autocomplete>
  </StyledBottomRightWrapper>
)
AutoPositioning.args = {
  label: 'Auto-positioning Autocomplete',
  initialIsOpen: true,
}
AutoPositioning.parameters = {
  docs: {
    description: {
      story:
        'The dropdown opens upwards when there is not enough space below it.',
    },
  },
}

export const ManyOptions: StoryFn<typeof Autocomplete> = (args) => (
  <StyledWrapper>
    <Autocomplete {...args}>
      {MANY_OPTIONS.map((x) => (
        <AutocompleteOption key={x.value} value={x.value}>
          {x.text}
        </AutocompleteOption>
      ))}
    </Autocomplete>
  </StyledWrapper>
)
ManyOptions.parameters = {
  docs: {
    description: {
      story:
        'Lists of more than 100 options are virtualised automatically, so only the options in view are rendered. This story has 10,000 options.',
    },
  },
}
