import { expect, test } from 'vitest'
import { render } from '@testing-library/react'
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
