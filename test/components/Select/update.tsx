import { useState } from 'react'
import userEvent from '@testing-library/user-event'
import { test, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { Select } from '@/src/index'
import { fail } from '@abw/badger-utils'

type Animal = { value: string, text: string }
type Callback = (animal?: Animal) => void

const animals = (): Animal[] => [
  { value: 'ant', text: 'Ant'     },
  { value: 'bat', text: 'Badger'  },
]

type Props = {
  value?: string
  options?: Animal[]
  onSelect?: Callback
  onUpdate?: Callback
}

// the options are created inline, and selecting one changes the parent's state
const Inline = ({ value, options, onSelect, onUpdate }: Props) => {
  const [count, setCount] = useState(0)
  return (
    <>
      <Select
        options={options ?? animals()}
        {...(value ? { value } : { })}
        {...(onUpdate ? { onUpdate } : { })}
        onSelect={
          animal => {
            onSelect?.(animal)
            // give up rather than hang if it loops
            if (count < 10) {
              setCount(count + 1)
            }
          }
        }
      />
      <div data-testid="count">{count}</div>
    </>
  )
}

const input = (container: HTMLElement) =>
  container.querySelector('div.select div.input') || fail('no input')

const choose = async (container: HTMLElement, text: string) => {
  const user = userEvent.setup()
  await user.click(input(container))
  const item = Array.from(container.querySelectorAll('div.item'))
    .find( item => item.textContent === text ) || fail(`no ${text}`)
  await user.click(item)
}

test('selecting with inline options calls onSelect once', async () => {
  const onSelect = vi.fn()
  const { container } = render(<Inline onSelect={onSelect}/>)
  expect(onSelect).not.toHaveBeenCalled()
  await choose(container, 'Badger')
  expect(onSelect).toHaveBeenCalledTimes(1)
  expect(input(container)).toHaveTextContent('Badger')
})

test('the initial value is reported once and a selection is kept', async () => {
  const onSelect = vi.fn()
  const { container } = render(<Inline value="ant" onSelect={onSelect}/>)
  expect(onSelect).toHaveBeenCalledTimes(1)
  await choose(container, 'Badger')
  expect(onSelect).toHaveBeenCalledTimes(2)
  expect(onSelect).toHaveBeenLastCalledWith(animals()[1])
  expect(input(container)).toHaveTextContent('Badger')
})

test('a value is selected when its option arrives later', () => {
  const onSelect = vi.fn()
  const onUpdate = vi.fn()
  const props = { value: 'bat', onSelect, onUpdate }
  const { container, rerender } = render(<Inline {...props} options={[]}/>)
  expect(onUpdate).not.toHaveBeenCalled()
  rerender(<Inline {...props}/>)
  expect(input(container)).toHaveTextContent('Badger')
  expect(onUpdate).toHaveBeenLastCalledWith(animals()[1])
  expect(onSelect).not.toHaveBeenCalled()
})

test('a new value or option label is reported', () => {
  const onUpdate = vi.fn()
  const { container, rerender } = render(
    <Inline value="ant" onUpdate={onUpdate}/>
  )
  rerender(<Inline value="bat" onUpdate={onUpdate}/>)
  expect(input(container)).toHaveTextContent('Badger')
  expect(onUpdate).toHaveBeenLastCalledWith(animals()[1])

  const renamed = { value: 'bat', text: 'Bat' }
  rerender(<Inline value="bat" options={[renamed]} onUpdate={onUpdate}/>)
  expect(input(container)).toHaveTextContent('Bat')
  expect(onUpdate).toHaveBeenLastCalledWith(renamed)
})
