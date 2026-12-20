import { expect, test } from 'vitest'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DataTable } from '@/src/index'

type Person = { name: string, age: number | null }
const rows: Person[] = [{ name: 'Alice', age: 42 }, { name: 'Bob', age: null }]

test('display function receives a typed row', () => {
  const { container } = render(
    <DataTable
      rows={rows}
      columns={{
        name: true,
        summary: {
          heading: 'Summary',
          display: ({ row }) => <b>{row.name}:{row.age ?? '?'}</b>,
        },
      }}
      onRowClick={row => row.name.toUpperCase()}
    />
  )
  expect(container.textContent).toContain('Alice:42')
  expect(container.textContent).toContain('Bob:?')
})

test('onRowClick is called with the row and its index', async () => {
  const clicked: [Person, number][] = []
  const { getByText } = render(
    <DataTable
      rows={rows}
      columns="name age"
      onRowClick={(row, rowIndex) => clicked.push([row, rowIndex])}
    />
  )
  await userEvent.click(getByText('Bob'))
  expect(clicked).toEqual([[rows[1], 1]])
})
