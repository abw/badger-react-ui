import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DataTable, MultiSelect, Sortable, SortableHandle, SortableItemProps } from '@/src/index'

const Item = ({ item, setNodeRef, style }: SortableItemProps) =>
  <div ref={setNodeRef} style={style} data-testid="item">
    <SortableHandle className="grip" aria-label={`Move ${item.id}`}>
      =
    </SortableHandle>
    <input aria-label={`Note for ${item.id}`}/>
  </div>

test('the handle should be the part of an item that is focussed', async () => {
  const user = userEvent.setup()
  render(<Sortable items={[{ id: 'a' }, { id: 'b' }]} setOrder={() => {}} Item={Item}/>)
  const handle = screen.getByRole('button', { name: 'Move a' })
  expect(handle).toHaveClass('sortable-handle', 'grip')
  expect(screen.getAllByTestId('item')[0]).not.toHaveAttribute('tabindex')
  await user.tab()
  expect(handle).toHaveFocus()
  await user.tab()
  expect(screen.getByLabelText('Note for a')).toHaveFocus()
})

test('a key should pick up the item from the handle but not from inside the item', async () => {
  const user = userEvent.setup()
  render(<Sortable items={[{ id: 'a' }, { id: 'b' }]} setOrder={() => {}} Item={Item}/>)
  await user.type(screen.getByLabelText('Note for a'), 'x y')
  expect(screen.getByLabelText('Note for a')).toHaveValue('x y')
  const handle = screen.getByRole('button', { name: 'Move a' })
  expect(handle).not.toHaveAttribute('aria-pressed')
  handle.focus()
  await user.keyboard(' ')
  await expect.poll(() => handle.getAttribute('aria-pressed')).toBe('true')
})

test('the handles in the columns menu should work from the keyboard', async () => {
  const user = userEvent.setup()
  const { container } = render(<DataTable columns="id name" rows={[{ id: 1, name: 'Badger' }]}/>)
  await user.click(screen.getByText('Columns'))
  const handle = screen.getByRole('button', { name: 'Move Name' })
  container.querySelectorAll('.sortable.item').forEach(
    item => expect(item).not.toHaveAttribute('tabindex')
  )
  handle.focus()
  await user.keyboard('{Enter}')
  await expect.poll(() => handle.getAttribute('aria-pressed')).toBe('true')
})

test('the handles in a sortable MultiSelect should work from the keyboard', async () => {
  const user = userEvent.setup()
  const options = ['Cat', { id: 'dog', text: 'Dog' }]
  const { container } = render(<MultiSelect options={options} values={options} sortable/>)
  const items = container.querySelectorAll('.sortable.item')
  expect(items).toHaveLength(2)
  items.forEach(
    item => expect(item).not.toHaveAttribute('tabindex')
  )
  expect(screen.getByRole('button', { name: 'Move Cat' })).toBeInTheDocument()
  const handle = screen.getByRole('button', { name: 'Move Dog' })
  // a screen reader can send a click, which shouldn't unselect it
  handle.click()
  expect(handle).toBeInTheDocument()
  handle.focus()
  await user.keyboard(' ')
  await expect.poll(() => handle.getAttribute('aria-pressed')).toBe('true')
})

test('the label for the handles can be changed', async () => {
  const user = userEvent.setup()
  render(
    <>
      <MultiSelect
        options={['Chat']}
        values={['Chat']}
        dragLabel={text => `Déplacer ${text}`}
        sortable
      />
      <DataTable
        columns="nom"
        rows={[]}
        columnsText="Colonnes"
        columnsDragLabel={heading => `Déplacer ${heading}`}
      />
    </>
  )
  await user.click(screen.getByText('Colonnes'))
  expect(screen.getByRole('button', { name: 'Déplacer Chat' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Déplacer Nom' })).toBeInTheDocument()
})
