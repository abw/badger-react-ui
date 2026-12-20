import { ReactNode } from 'react'

export type RadioOnChange = (value: unknown) => void

export type RadioLabelProps = {
  className?: string
  disabled?: boolean
  children: React.ReactNode
}

export type RadioInputProps = {
  name: string
  option: RadioOptionObject
  tabIndex?: number
  onChange: RadioOnChange
  checked?: boolean
  className?: string
}

export type RadioOptionObject<V = unknown> = {
  value: V
  text?: ReactNode
  label?: string
  name?: string
  labelClass?: string
  disabled?: boolean
  inputClass?: string
}

// an option is either an object with a value or just the value itself
export type RadioOptionItem<V = unknown> = RadioOptionObject<V> | V

export type RadioOptionProps = {
  name: string
  value?: unknown
  option: RadioOptionObject
  checked?: boolean
  inline?: boolean
  border?: boolean
  labelClass?: string
  inputClass?: string
  Label?: RadioLabelType
  Input?: RadioInputType,
  onChange: RadioOnChange
}

// The value type V is inferred from `options` and is the type passed to
// `value` and `onChange`
export type RadioProps<V = unknown> =
  Omit<RadioOptionProps, 'name' | 'option' | 'value' | 'onChange'> & {
  name?: string
  value?: V
  onChange: (value: V) => void
  options: RadioOptionItem<V>[]
  className?: string
  disabled?: boolean
  Option?: RadioOptionType
}

export type RadioLabelType = React.FC<RadioLabelProps>
export type RadioInputType = React.FC<RadioInputProps>
export type RadioOptionType = React.FC<RadioOptionProps>
export type RadioType = <V = unknown>(props: RadioProps<V>) => React.ReactNode