import userEvent from '@testing-library/user-event'
import { test, expect, vi } from 'vitest'
import { render, act } from '@testing-library/react'
import { Search, SearchContent, useSearch } from '@/src/index'
import { sleep } from '@abw/badger-utils'

const animals = ['Alan Aardvark', 'Bart Badger', 'Bobby Badger']

const onSearch = (input: string) => {
  if (input === 'throw') {
    throw new Error('Nope')
  }
  return animals.filter(
    animal => animal.toLowerCase().includes(input.toLowerCase())
  )
}

const setup = (props = {}) => {
  const user = userEvent.setup()
  const view = render(<Search onSearch={onSearch} debounceTime={10} {...props}/>)
  const input = view.container.querySelector('input') as HTMLInputElement
  const items = () => view.container.querySelectorAll('div.menu div.item')
  const wait = () => act( () => sleep(50) )
  return { user, input, items, wait, ...view }
}

test('should clear and reset via the onLoad handle', async () => {
  let search: { clear: () => void, reset: () => void } | undefined
  const onClear = vi.fn()
  const onReset = vi.fn()
  const { input } = setup({
    value: 'Bart Badger',
    onLoad: (s: typeof search) => search = s,
    onClear, onReset
  })
  expect(input.value).toBe('Bart Badger')
  act( () => search!.clear() )
  expect(input.value).toBe('')
  expect(onClear).toHaveBeenCalledTimes(1)
  act( () => search!.reset() )
  // with no initialValue, reset() falls back to the value property
  expect(input.value).toBe('Bart Badger')
  expect(onReset).toHaveBeenCalledTimes(1)
})

test('should update the input when the value changes', () => {
  const { input, rerender } = setup({ value: 'Bart Badger' })
  rerender(<Search onSearch={onSearch} value="Bobby Badger"/>)
  expect(input.value).toBe('Bobby Badger')
})

test('should select a result with the keyboard', async () => {
  const onSelect = vi.fn()
  const { user, input, items, wait } = setup({ onSelect })
  await user.type(input, 'ba')
  await wait()
  expect(items().length).toBe(2)
  await user.keyboard('{ArrowDown}{Enter}')
  expect(onSelect).toHaveBeenCalledWith('Bobby Badger')
  expect(input.value).toBe('Bobby Badger')
  expect(items().length).toBe(0)
})

test('should not search when input drops below minLength', async () => {
  const spy = vi.fn(onSearch)
  const { user, input, wait } = setup({ onSearch: spy })
  await user.type(input, 'ba{Backspace}')
  await wait()
  expect(spy).not.toHaveBeenCalled()
})

test('should display search errors', async () => {
  const { user, input, wait, container } = setup()
  await user.type(input, 'throw')
  await wait()
  expect(container.querySelector('.error')).toHaveTextContent('Nope')
})


test('should restore the value property on reset', () => {
  const Stored = () => {
    const { value, reset } = useSearch()
    return <button onClick={reset}>{String(value)}</button>
  }
  const { container } = setup({
    value: 'Bart Badger',
    Content: () => <><SearchContent/><Stored/></>
  })
  const button = container.querySelector('button') as HTMLButtonElement
  act( () => button.click() )
  expect(button).toHaveTextContent('Bart Badger')
})
