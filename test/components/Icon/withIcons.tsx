import { expect, test } from 'vitest'
import { render } from '@testing-library/react'
import { Badge, Button, Confirm, Details, WithIcons } from '@/src/index'

// Frozen, so that an attempt to modify the icon throws an error
const phone = Object.freeze({
  name: 'phone',
  color: 'green-50',
  className: 'beat',
  style: Object.freeze({ opacity: 0.5 })
})

// The types are checked by `pnpm typecheck`
test.each([
  ['icon',      <WithIcons icon={phone} text="Call"/>],
  ['iconLeft',  <WithIcons iconLeft={phone} text="Call"/>],
  ['iconRight', <WithIcons iconRight={phone} text="Call"/>],
  ['Button',    <Button iconLeft={phone} text="Call"/>],
  ['Badge',     <Badge iconRight={phone} text="Call"/>],
  ['Confirm',   <Confirm iconRight={phone} text="Call"/>],
  ['Details',   <Details iconLeft={phone} iconLeftRotate={90} summary="Call"/>],
])('%s should accept an icon as an object', (_name, element) => {
  const { container } = render(element)
  expect(container.querySelector('svg')).toHaveClass('beat', 'green', 'fgc-50')
})

test('should not add the class to the icon object each time', () => {
  const icon = { name: 'phone', style: { opacity: 0.5 } }
  const element = () =>
    <Details
      summary="Call"
      iconLeft={icon}
      iconLeftClass="beat"
      iconLeftRotate={90}
    />
  const { container, rerender } = render(element())
  const before = container.querySelector('svg')?.getAttribute('class')
  rerender(element())
  expect(container.querySelector('svg')?.getAttribute('class')).toBe(before)
  expect(icon).toStrictEqual({ name: 'phone', style: { opacity: 0.5 } })
})

test('should reject an icon object without a name', () => {
  // @ts-expect-error: the name is missing
  const bad = <WithIcons iconLeft={{ color: 'red' }}/>
  expect(bad).toBeTruthy()
})
