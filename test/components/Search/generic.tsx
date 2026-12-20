import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { render } from '@testing-library/react'
import { Search } from '@/src/index'

type Person = { id: number, name: string, company: string }
const people: Person[] = [
  { id: 1, name: 'Alice Adams', company: 'Acme Ltd' },
  { id: 2, name: 'Bob Brown',   company: 'Brown & Co' },
]

test('results are typed by what onSearch returns, and displayResult can return an element', async () => {
  const selected: Person[] = []
  const user = userEvent.setup()
  const { container, findByText } = render(
    <Search
      debounceTime={0}
      onSearch={ input => people.filter( p => p.name.toLowerCase().includes(input.toLowerCase()) ) }
      displayResult={ person => <div className="summary">{person.name} ({person.company})</div> }
      displayValue={ person => person.name.toUpperCase() }
      onSelect={ person => selected.push(person) }
    />
  )
  await user.type(container.querySelector('input')!, 'bob')
  await user.click(await findByText('Bob Brown (Brown & Co)'))
  expect(selected).toEqual([ people[1] ])
  expect(container.querySelector('input')!.value).toBe('BOB BROWN')
})

test('the result type is checked', () => {
  render(
    <Search
      onSearch={ () => people }
      // @ts-expect-error the person doesn't have a surname
      displayValue={ person => person.surname }
      // @ts-expect-error the person doesn't have a surname
      displayResult={ person => <b>{person.surname}</b> }
      // @ts-expect-error the person doesn't have a surname
      onSelect={ person => person.surname }
    />
  )
})
