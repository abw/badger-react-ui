import React from 'react'
import { DebugOptions, SelectOption } from '@/src/utils'
import { multiSelectModelDefaults, multiSelectRenderDefaults } from './defaults'
import { PropsObject } from '@/src/types'
import { SortableDataItem } from '../Sortable'
import { SelectProps } from '../Select/types'

export type MultiSelectModelDefaults  = typeof multiSelectModelDefaults
export type MultiSelectRenderDefaults = typeof multiSelectRenderDefaults

export type MultiSelectProps<O extends SelectOption = SelectOption> =
  DebugOptions &
  Partial<MultiSelectModelDefaults> &
  Partial<MultiSelectRenderDefaults> &
  MultiSelectCommonProps<O> & {
  value?: O | O[]
  values?: O[]
  onChange?: (values: O[]) => void
  onUpdate?: (values: O[]) => void
}

export type MultiSelectRenderProps =
  MultiSelectRenderDefaults &
  MultiSelectCommonProps & {
  values: SelectOption[]
  contentClass: string
  contentRef: React.RefObject<HTMLDivElement | null>
  optionValue: MultiSelectModelDefaults['optionValue']
  optionIsSelected: (option: SelectOption) => boolean,
  onSelect: (option: SelectOption) => void
  selectMultiOption: (option: SelectOption) => boolean
  unselectMultiOption: (option: SelectOption) => boolean
  setValuesOrder: (values: SelectOption[]) => void
}

export type MultiSelectCommonProps<O extends SelectOption = SelectOption> = {
  options: O[],
  search?: boolean
  className?: string,
  sortable?: boolean
  selectedIcon?: string | PropsObject
  unselectedIcon?: string | PropsObject
  Content?: React.FC
  Option?: React.ComponentType<MultiSelectOptionProps>
  Select?: React.ComponentType<SelectProps>
  Selection?: React.ComponentType<MultiSelectSelectionProps>
  Selections?: React.FC
  SortSelections?: React.FC
  select?: Omit<SelectProps, 'options' | 'value' | 'onUpdate' | 'onSelect'>
}


export type MultiSelectOptionProps = {
  option: SelectOption
}

export type MultiSelectSelectionProps = {
  selection: SelectOption,
  dragHandle?: React.JSX.Element
}

export type MultiSelectUnselectProps = {
  selection: SelectOption
}

export type MultiSelectSortItem = SortableDataItem & {
  value: SelectOption
}