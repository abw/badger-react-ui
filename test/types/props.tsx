import { expect, test } from 'vitest'
import {
  Accordion, Alert, Badge, Button, Buttons, Checkbox, Confirm, DataTable,
  DataTables, Details, Dropdown, DropdownMenu, Modal, MultiSelect, Overlay,
  Pager, Radio, Range, RangeMax, RangeMin, Search, Select, Spinner, Tabset,
  Tiles, Toggle
} from '@/src/index'

// Checked by `pnpm typecheck`: an unused @ts-expect-error is an error.
test('components reject unknown props', () => {
  const bad = [
    // @ts-expect-error: unknown prop
    <Accordion items={[]} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Alert bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Badge bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Button bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Buttons bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Checkbox bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Confirm bogus={1}/>,
    // @ts-expect-error: unknown prop
    <DataTable rows={[]} columns="a" bogus={1}/>,
    // @ts-expect-error: unknown prop
    <DataTables rows={[]} columns="a" bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Details summary="x" bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Dropdown bogus={1}/>,
    // @ts-expect-error: unknown prop
    <DropdownMenu options={[]} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Modal bogus={1}/>,
    // @ts-expect-error: unknown prop
    <MultiSelect options={[]} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Overlay bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Pager pages={1} setPage={() => {}} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Radio options={[]} onChange={() => {}} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Range bogus={1}/>,
    // @ts-expect-error: unknown prop
    <RangeMin bogus={1}/>,
    // @ts-expect-error: unknown prop
    <RangeMax bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Search onSearch={() => []} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Select options={[]} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Spinner bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Tabset tabs={[]} bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Tiles bogus={1}/>,
    // @ts-expect-error: unknown prop
    <Toggle bogus={1}/>,
  ]
  expect(bad.length).toBe(26)
})

test('sizes are suggested but any string is accepted', () => {
  const ok = [
    <Button size="large"/>,
    <Button size="x3"/>,
    <Button size="my-own-size"/>,
  ]
  // @ts-expect-error: a size is a string
  const bad = <Button size={3}/>
  expect(ok.length + [bad].length).toBe(4)
})
