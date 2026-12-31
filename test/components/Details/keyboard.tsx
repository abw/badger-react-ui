import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Accordion, Details, DetailsSummaryProps } from '@/src/index'

test('the summary should be a button that says if the details are open', async () => {
  const user = userEvent.setup()
  render(<Details summary="Hello" content="World"/>)
  const summary = screen.getByRole('button', { name: 'Hello' })
  expect(summary).toHaveAttribute('aria-expanded', 'false')
  await user.click(summary)
  expect(summary).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByText('World')).toBeInTheDocument()
})

test.each([
  ['Enter', '{Enter}'],
  ['Space', ' '],
])('%s should open and close the details', async (_name, key) => {
  const user = userEvent.setup()
  render(<Details summary="Hello" content="World"/>)
  await user.tab()
  const summary = screen.getByRole('button', { name: 'Hello' })
  expect(summary).toHaveFocus()
  await user.keyboard(key)
  expect(screen.getByText('World')).toBeInTheDocument()
  await user.keyboard(key)
  expect(screen.queryByText('World')).toBeNull()
  expect(summary).toHaveFocus()
})

test('holding a key down should only toggle the details once', async () => {
  const user = userEvent.setup()
  render(<Details summary="Hello" content="World"/>)
  await user.tab()
  await user.keyboard('{Enter>4/}')
  expect(screen.getByText('World')).toBeInTheDocument()
})

test('other keys should be ignored', async () => {
  const user = userEvent.setup()
  render(<Details summary="Hello" content="World"/>)
  await user.tab()
  await user.keyboard('a{ArrowDown}{Escape}')
  expect(screen.queryByText('World')).toBeNull()
})

test('keys pressed in an element inside the summary should be left to it', async () => {
  const user = userEvent.setup()
  render(<Details summary={<input aria-label="Name"/>} content="World"/>)
  screen.getByLabelText('Name').focus()
  await user.keyboard('a b{Enter}')
  expect(screen.getByLabelText('Name')).toHaveValue('a b')
  expect(screen.queryByText('World')).toBeNull()
})

test('each item in an accordion should work from the keyboard', async () => {
  const user = userEvent.setup()
  render(
    <Accordion
      items={[
        { summary: 'One', content: 'First' },
        { summary: 'Two', content: 'Second' },
      ]}
    />
  )
  await user.tab()
  await user.tab()
  await user.keyboard('{Enter}')
  expect(screen.queryByText('First')).toBeNull()
  expect(screen.getByText('Second')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'true')
})

test('a custom Summary should be told if the details are open', async () => {
  const user = userEvent.setup()
  const Summary = vi.fn(({ summary, isOpen, toggleOpen }: DetailsSummaryProps) =>
    <button aria-expanded={isOpen} onClick={toggleOpen}>{summary}</button>
  )
  render(<Details summary="Hello" content="World" Summary={Summary}/>)
  const button = screen.getByRole('button', { name: 'Hello' })
  expect(button).toHaveAttribute('aria-expanded', 'false')
  await user.click(button)
  expect(button).toHaveAttribute('aria-expanded', 'true')
})
