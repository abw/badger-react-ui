import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DataTable } from '@/src/index'

test('the columns menu should keep the focus when a column is toggled', async () => {
  const user = userEvent.setup()
  render(<DataTable columns="id name" rows={[{ id: 1, name: 'Badger' }]}/>)
  await user.click(screen.getByText('Columns'))
  const checkbox = screen.getAllByRole('checkbox')[0]
  expect(checkbox).toBeChecked()
  await user.click(checkbox)
  expect(checkbox).not.toBeChecked()
  expect(checkbox).toHaveFocus()
  await user.keyboard(' ')
  expect(checkbox).toBeChecked()
})
