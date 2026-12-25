import { expect, test } from 'vitest'
import { DropdownMenu, MultiSelect, Radio, Select } from '@/src/index'
import type { RenderableValue } from '@/src/utils'

type Country = { value: string, text: string, population: number }
const countries: Country[] = [{ value: 'uk', text: 'UK', population: 67 }]

test('Select passes the option type to its callbacks', () => {
  const ok = [
    <Select
      options={countries}
      value={countries[0]}
      onSelect={country => country?.population.toFixed(0)}
      onUpdate={country => country?.text.toUpperCase()}
    />,
    // the value of an option is accepted as well as the option
    <Select options={countries} value="uk"/>,
    // simple options still work
    <Select options={['a', 'b']} onSelect={option => option?.toString()}/>,
  ]
  const bad = [
    // @ts-expect-error: no such property on a Country
    <Select options={countries} onSelect={country => country?.nope}/>,
  ]
  expect(ok.length + bad.length).toBe(4)
})

test('Select passes the option type to displayValue and displayOption', () => {
  const ok = [
    <Select
      options={countries}
      displayValue={country => country.text}
      displayOption={country => <b>{country.population.toFixed(0)}</b>}
    />,
    // a renderer which takes any value is still accepted
    <Select
      options={countries}
      displayOption={(option: RenderableValue) => String(option)}
    />,
  ]
  const bad = [
    // @ts-expect-error: no such property on a Country
    <Select options={countries} displayValue={country => country.nope}/>,
    // @ts-expect-error: no such property on a Country
    <Select options={countries} displayOption={country => country.nope}/>,
  ]
  expect(ok.length + bad.length).toBe(4)
})

test('MultiSelect passes the option type to its callbacks', () => {
  const ok = (
    <MultiSelect
      options={countries}
      onChange={values => values.map(country => country.population)}
    />
  )
  const bad = (
    <MultiSelect
      options={countries}
      // @ts-expect-error: no such property on a Country
      onChange={values => values.map(country => country.nope)}
    />
  )
  expect([ok, bad].length).toBe(2)
})

test('DropdownMenu passes the option type to onSelect', () => {
  const ok = (
    <DropdownMenu
      options={countries}
      onSelect={country => country.population.toFixed(0)}
    />
  )
  const bad = (
    <DropdownMenu
      options={countries}
      // @ts-expect-error: no such property on a Country
      onSelect={country => country.nope}
    />
  )
  expect([ok, bad].length).toBe(2)
})

test('DropdownMenu passes the option type to displayOption', () => {
  const ok = [
    <DropdownMenu
      options={countries}
      displayOption={country => <b>{country.population.toFixed(0)}</b>}
    />,
    // a renderer which takes any value is still accepted
    <DropdownMenu
      options={countries}
      displayOption={(option: RenderableValue) => String(option)}
    />,
  ]
  const bad = (
    <DropdownMenu
      options={countries}
      // @ts-expect-error: no such property on a Country
      displayOption={country => country.nope}
    />
  )
  expect([...ok, bad].length).toBe(3)
})

test('Radio infers the value type from the options', () => {
  const ok = [
    <Radio options={['a', 'b']} value="a" onChange={value => value.toUpperCase()}/>,
    <Radio options={[1, 2]} onChange={value => value.toFixed(0)}/>,
    <Radio
      options={[{ value: 1, text: 'One' }, { value: 2, text: 'Two' }]}
      onChange={value => value.toFixed(0)}
    />,
  ]
  const bad = (
    // @ts-expect-error: value is a string
    <Radio options={['a', 'b']} onChange={value => value.toFixed(0)}/>
  )
  expect(ok.length + [bad].length).toBe(4)
})
