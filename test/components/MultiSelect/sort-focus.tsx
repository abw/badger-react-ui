import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MultiSelect } from '@/src/index'

const items = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>('.selections .sortable.item')]

const handle = (item: HTMLElement) =>
  item.querySelector<HTMLElement>('.sortable-handle')

test('sortable selections should keep the focus when another is removed', async () => {
  const values = ['Cat', 'Dog']
  const { container } = render(
    <MultiSelect options={['Ant', 'Cat', 'Dog']} values={values} sortable/>
  )
  const [cat, dog] = items(container)
  handle(dog)?.focus()
  // a click from a script, which doesn't move the focus
  screen.getByText('Cat').click()
  await expect.poll(() => cat.isConnected).toBe(false)
  expect(items(container)).toEqual([dog])
  expect(handle(dog)).toHaveFocus()
})

test('sortable selections can have the same value twice', () => {
  const values = [{ id: 1, text: 'Cat' }, { id: 1, text: 'Cat' }]
  const { container } = render(
    <MultiSelect options={[{ id: 1, text: 'Cat' }]} values={values} sortable/>
  )
  expect(items(container)).toHaveLength(2)
})
