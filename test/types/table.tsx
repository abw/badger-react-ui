import { expect, test } from 'vitest'
import { Table } from '@/src/index'

type Person = { name: string, age: number }
const rows: Person[] = [{ name: 'Alice', age: 42 }]

test('Table column functions receive a typed row', () => {
  const ok = (
    <Table
      rows={rows}
      columns={{
        name: { head: 'Name' },
        summary: { body: ({ row }) => `${row.name} (${row.age.toFixed(0)})` },
      }}
    />
  )
  const bad = (
    <Table
      rows={rows}
      columns={{
        // @ts-expect-error: no such property on the row
        summary: { body: ({ row }) => row.nope },
      }}
    />
  )
  const untyped = (
    <Table
      rows={[{ a: 1 }]}
      columns={{ a: { body: ({ row }) => String(row.a) } }}
    />
  )
  // @ts-expect-error: unknown prop
  const unknownProp = <Table bogus={1}/>
  expect([ok, bad, untyped, unknownProp].length).toBe(4)
})
