import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Sortable, useSortable, SortableDataItem, SortableItemProps } from '@/src/index'

type Animal = SortableDataItem & { name: string, hidden?: boolean }

const animals: Animal[] = [
  { id: 1, name: 'Aardvark' },
  { id: 2, name: 'Badger' },
]

type ItemProps = SortableItemProps<Animal> & { onToggle?: (id: Animal['id']) => void }

const Item = ({ item, setNodeRef, style, onToggle }: ItemProps) =>
  <li ref={setNodeRef} style={style}>
    <button onClick={() => onToggle?.(item.id)}>
      {item.hidden ? 'Show' : 'Hide'} {item.name}
    </button>
    <input aria-label={`Note for ${item.name}`}/>
  </li>

const useAnimals = () => {
  const [items, setItems] = useState(animals)
  const onToggle = (id: Animal['id']) =>
    setItems(
      items => items.map(
        item => item.id === id ? { ...item, hidden: ! item.hidden } : item
      )
    )
  return { items, setItems, onToggle }
}

const SortableAnimals = () => {
  const { items, setItems, onToggle } = useAnimals()
  return <Sortable items={items} setOrder={setItems} Item={Item} onToggle={onToggle}/>
}

const UseSortableAnimals = () => {
  const { items, setItems, onToggle } = useAnimals()
  const { Context, Content } = useSortable({ items, setOrder: setItems, Item, onToggle })
  return <Context><ul><Content/></ul></Context>
}

test.each([
  ['Sortable', SortableAnimals],
  ['useSortable', UseSortableAnimals],
])('%s should keep the focus and state of the items when they change', async (_name, Component) => {
  const user = userEvent.setup()
  render(<Component/>)
  await user.type(screen.getByLabelText('Note for Aardvark'), 'nocturnal')

  const button = screen.getByRole('button', { name: 'Hide Badger' })
  await user.click(button)
  expect(button).toHaveTextContent('Show Badger')
  expect(button).toHaveFocus()
  expect(screen.getByLabelText('Note for Aardvark')).toHaveValue('nocturnal')

  // it uses the latest props each time
  await user.keyboard('{Enter}')
  expect(button).toHaveTextContent('Hide Badger')
  expect(button).toHaveFocus()
})

test('should pass extra properties to the List and Item', () => {
  const List = vi.fn(({ children }) => <ul>{children}</ul>)
  render(<Sortable items={animals} setOrder={() => {}} List={List} Item={Item} extra="yes"/>)
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(List.mock.calls[0][0]).toMatchObject({ extra: 'yes' })
  expect(List.mock.calls[0][0]).not.toHaveProperty('items')
})

test('items should have a valid role', () => {
  const Spread = ({ item, setNodeRef, style, listeners, ...props }: SortableItemProps<Animal>) =>
    <div ref={setNodeRef} style={style} {...props} {...listeners}>{item.name}</div>
  render(<Sortable items={animals} setOrder={() => {}} Item={Spread}/>)
  expect(screen.getByRole('button', { name: 'Badger' })).toHaveAttribute('tabindex', '0')
})
