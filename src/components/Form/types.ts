import { FieldValue, FormButtonsProps } from '@abw/badger-form'
import { ButtonComponent, ButtonProps } from '../Button/types'
import { SpinnerComponent, SpinnerProps } from '../Spinner/types'
import { SelectOption } from '@/src/utils'
import { RangeOption, RangeState, RangeValue } from '../Range/types'
import { SearchOnSearch, SearchResult } from '../Search/types'
export type * as BadgerFormTypes from '@abw/badger-form'

export type SubmittingProps = SpinnerProps & {
  text?: string
  size?: string
  className?: string
  light?: boolean
  dark?: boolean
  fixed?: boolean
  spinnerSize?: string
  Spinner?: SpinnerComponent
}

export type CancelProps = ButtonProps & {
  Button?: ButtonComponent
}

export type ResetProps = ButtonProps & {
  Button?: ButtonComponent
}

export type SubmitProps = ButtonProps & {
  Button?: ButtonComponent
}

export type CancelSubmitProps = FormButtonsProps & {
  cancel?: CancelProps
  submit?: SubmitProps
}

export type ResetSubmitProps = FormButtonsProps & {
  reset?: ResetProps
  submit?: SubmitProps
}

export type InputRangeChangeValue = (
  min: number,
  max: number,
  state: RangeState
) => [number, number]

export type InputRangeMinChangeValue = (
  min: number,
  state: RangeState
) => number

export type InputRangeMaxChangeValue = (
  max: number,
  state: RangeState
) => number

export type InputRangeFieldExtras = {
  changeValue: InputRangeChangeValue
  options: RangeOption[]
  value: RangeValue
}

export type InputRangeMinFieldExtras = {
  changeValue: InputRangeMinChangeValue
  options: RangeOption[]
  value: RangeValue
}

export type InputRangeMaxFieldExtras = {
  changeValue: InputRangeMaxChangeValue
  options: RangeOption[]
  value: RangeValue
}

export type InputSearchFieldExtras = {
  onSearch: SearchOnSearch
  selectValue: (option?: SearchResult) => FieldValue
  onUpdate?: (option?: SearchResult) => void
}

export type InputMultiSelectFieldExtras = {
  options: SelectOption[]
  selectValue: (option?: SelectOption) => FieldValue
  onUpdate?: (values: SelectOption[]) => void
}

export type InputSelectFieldExtras = {
  options: SelectOption[]
  selectValue: (option?: SelectOption) => FieldValue
  onUpdate?: (option?: SelectOption) => void
}