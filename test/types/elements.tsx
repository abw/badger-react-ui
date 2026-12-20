import { expect, test } from 'vitest'
import { createRef } from 'react'
import { Badge, Button, Icon, Icons, Div, Flex, Table } from '@/src/index'

// These checks are made by `pnpm typecheck`: an unused @ts-expect-error is
// itself an error.  The runtime assertion just keeps vitest happy.
test('Icon and Icons reject unknown props', () => {
  const ok = [
    <Icon name="check" size="large" color="red"/>,
    <Icons names="check cross" size="large"/>,
  ]
  const bad = [
    // @ts-expect-error: unknown prop
    <Icon name="check" bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Icons names="check" bogus={1}/>,
  ]
  expect(ok.length + bad.length).toBe(4)
})

test('Div and Flex accept class flags', () => {
  const ok = [
    <Div flex center/>,
    <Flex column/>,
  ]
  expect(ok.length).toBe(2)
})

test('refs are typed on components that pass them to the DOM', () => {
  const button = createRef<HTMLButtonElement>()
  const div = createRef<HTMLDivElement>()
  const ok = [
    <Button ref={button}/>,
    <Badge ref={div}/>,
    <Table ref={null}/>,
  ]
  const bad = (
    // @ts-expect-error: a button ref is not a div ref
    <Badge ref={button}/>
  )
  expect(ok.length + [bad].length).toBe(4)
})
