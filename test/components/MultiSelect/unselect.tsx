import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MultiSelect } from '@/src/index'

const options = ['Ant', 'Cat', { id: 'dog', text: 'Dog' }]
const remove = (name: string) => screen.getByRole('button', { name: `Remove ${name}` })

test.each([
  ['Enter', '{Enter}', false],
  ['Space', ' ', false],
  ['Enter when sortable', '{Enter}', true],
  ['Space when sortable', ' ', true],
])('selections can be removed with %s', async (_name, key, sortable) => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  const { container } = render(
    <MultiSelect options={options} values={options} onChange={onChange} sortable={sortable}/>
  )
  // the focus moves to the next one
  remove('Ant').focus()
  await user.keyboard(key)
  expect(screen.queryByRole('button', { name: 'Remove Ant' })).toBeNull()
  expect(onChange).toHaveBeenLastCalledWith(options.slice(1))
  expect(remove('Cat')).toHaveFocus()

  // or the previous one if it was the last
  remove('Dog').focus()
  await user.keyboard(key)
  expect(remove('Cat')).toHaveFocus()

  // or the select if there aren't any left, without opening it
  await user.keyboard(key)
  expect(container.querySelectorAll('.selection')).toHaveLength(0)
  expect(container.querySelector('.input')).toHaveFocus()
  expect(container.querySelector('.menu')).toBeNull()
})

test('clicking the icon should only remove one of two selections that are the same', async () => {
  const user = userEvent.setup()
  const { container } = render(<MultiSelect options={options} values={['Cat', 'Cat']}/>)
  await user.click(screen.getAllByRole('button', { name: 'Remove Cat' })[0])
  expect(container.querySelectorAll('.selection')).toHaveLength(1)
})

test('clicking on a selection should still remove it', async () => {
  const user = userEvent.setup()
  const { container } = render(<MultiSelect options={options} values={['Cat', 'Ant']}/>)
  await user.click(screen.getByText('Cat'))
  expect(container.querySelectorAll('.selection')).toHaveLength(1)
})

test('the label can be changed', () => {
  render(<MultiSelect options={options} values={['Cat']} unselectLabel={text => `Lose ${text}`}/>)
  expect(screen.getByRole('button', { name: 'Lose Cat' })).toBeInTheDocument()
})
