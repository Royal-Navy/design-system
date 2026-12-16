import React from 'react'

import { renderToStaticMarkup } from 'react-dom/server'
import { render, screen, waitFor } from '@testing-library/react'

import { FloatingBox } from '.'
import { useStatefulRef } from '../../hooks/useStatefulRef'

function setupOffsetHeightMock(offsetHeight: number) {
  jest.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    top: 0,
    left: 0,
    right: 100,
    bottom: 100,
    width: 100,
    height: 100,
    x: 0,
    y: 0,
    toJSON() {
      return this
    },
  })

  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
    value: offsetHeight,
  })
}

function setup() {
  render(
    <FloatingBox
      isVisible
      placement="bottom"
      renderTarget={<div>Hello, World!</div>}
      role="dialog"
      aria-modal
    >
      <pre>This is some arbitrary JSX</pre>
    </FloatingBox>
  )
}

it('renders the floating box when provided with a `renderTarget` and arbitrary JSX content', () => {
  setup()

  expect(screen.getByTestId('floating-box')).toHaveAttribute('role', 'dialog')
  expect(screen.getByTestId('floating-box')).toHaveAttribute('aria-modal')
  expect(screen.getByText('Hello, World!')).toBeInTheDocument()
  expect(screen.getByTestId('floating-box-content').innerHTML).toContain(
    renderToStaticMarkup(<pre>This is some arbitrary JSX</pre>)
  )
  expect(screen.getByTestId('floating-box-styled-target')).toBeInTheDocument()
})

it('renders the floating box when provided with a `renderTargetElement` and arbitrary JSX content', () => {
  const TestComponent = () => {
    const [element, setElement] = useStatefulRef()

    return (
      <>
        <div ref={setElement}>Hello, World!</div>
        <FloatingBox isVisible targetElement={element} role="dialog" aria-modal>
          <pre>This is some arbitrary JSX</pre>
        </FloatingBox>
      </>
    )
  }

  render(<TestComponent />)

  expect(screen.getByTestId('floating-box')).toHaveAttribute('role', 'dialog')
  expect(screen.getByTestId('floating-box')).toHaveAttribute('aria-modal')
  expect(screen.getByText('Hello, World!')).toBeInTheDocument()
  expect(screen.getByTestId('floating-box-content').innerHTML).toContain(
    renderToStaticMarkup(<pre>This is some arbitrary JSX</pre>)
  )
  expect(
    screen.queryByTestId('floating-box-styled-target')
  ).not.toBeInTheDocument()
})

it('does not generate a new content `id` when the content changes', () => {
  const ExampleFloatingBox = ({ children: content }: { children: string }) => (
    <FloatingBox
      isVisible
      renderTarget={<div>Hello, World!</div>}
      role="dialog"
      aria-modal
    >
      <>{content}</>
    </FloatingBox>
  )

  const { rerender } = render(
    <ExampleFloatingBox>Initial content</ExampleFloatingBox>
  )
  const initialId = screen.getByTestId('floating-box-content').id
  rerender(<ExampleFloatingBox>Updated content</ExampleFloatingBox>)

  expect(screen.getByTestId('floating-box-content')).toHaveAttribute(
    'id',
    initialId
  )
})

it('sets the position of the floating box', async () => {
  const offsetHeight = 100

  setupOffsetHeightMock(offsetHeight)
  setup()

  await waitFor(() => {
    expect(screen.getByTestId('floating-box')).toHaveStyle({
      transform: `translate(0px, ${offsetHeight}px)`,
    })
  })
})

it('sets the position of the floating box when the ref is null', async () => {
  const offsetHeight = 100

  setupOffsetHeightMock(offsetHeight)
  setup()

  await waitFor(() => {
    expect(screen.getByTestId('floating-box')).toHaveStyle({
      transform: `translate(0px, ${offsetHeight}px)`,
    })
  })
})

it.each(['auto-start', 'auto-end'] as const)(
  'resolves the `%s` placement to an aligned side',
  async (placement) => {
    render(
      <FloatingBox
        isVisible
        placement={placement}
        renderTarget={<div>Hello, World!</div>}
      >
        <pre>This is some arbitrary JSX</pre>
      </FloatingBox>
    )

    await waitFor(() => {
      expect(screen.getByTestId('floating-box')).toHaveAttribute(
        'data-popper-placement',
        expect.stringMatching(/^(top|right|bottom|left)-(start|end)$/)
      )
    })
  }
)

describe('FloatingBox with a `targetRef`', () => {
  it('points the ref at the element wrapping `renderTarget`', () => {
    const targetRef = React.createRef<HTMLDivElement>()

    render(
      <FloatingBox
        renderTarget={<button type="button">Target</button>}
        targetRef={targetRef}
      >
        <div>Content</div>
      </FloatingBox>
    )

    expect(targetRef.current).toBe(
      screen.getByTestId('floating-box-styled-target')
    )
    expect(targetRef.current).toContainElement(
      screen.getByRole('button', { name: 'Target' })
    )
  })
})
