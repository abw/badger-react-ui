import { WithIconsProps } from '../Icon'
import { useTrigger, UseTriggerProps } from '@/src/hooks'
import { selectModelDefaults, selectRenderDefaults } from './defaults'
import { FindOption, SearchOptions, SelectOption, SelectOptionObject, SelectValue } from '@/src/utils'

export type SelectModelDefaults = typeof selectModelDefaults
export type SelectRenderDefaults = typeof selectRenderDefaults

// The option type O is inferred from `options` and is the type passed to
// `value`, `onUpdate` and `onSelect`
export type SelectProps<O extends SelectOption = SelectOption> =
  UseTriggerProps &
  WithIconsProps &
  Partial<SelectModelDefaults> &
  Partial<SelectRenderDefaults> & {
  options: O[]
  // the value can be an option or just the value of an option
  value?: O | SelectValue
  disabled?: boolean
  wide?: boolean

  // className?: string      // FIXME: vs className (as an add-in?)
  // selectClass?: string    // FIXME: vs className (as an add-in?)
  onUpdate?: (value?: O) => void
  onSelect?: (value?: O) => void,
  findOption?: FindOption
  searchOptions?: SearchOptions
  Content?: SelectContentType
  Input?: SelectInputType,
  Search?: SelectSearchType,
  Menu?: SelectMenuType,
  Item?: SelectItemType
  NoOptions?: SelectNoOptionsType
  Heading?: SelectHeadingType
  Separator?: SelectSeparatorType
  Option?: SelectOptionType
}

export type SelectRenderProps =
  Omit<ReturnType<typeof useTrigger>, 'triggerProps'> &
  SelectProps &
  SelectRenderDefaults & {
    cursor?:        number | null
    setCursor:      (index: number) => void
      selected?:      SelectOption
    value?:         SelectOption
    selectOption:   (value: SelectOption) => void,
    menuRef:        React.RefObject<HTMLDivElement | null>
    activeRef:      (ref: HTMLElement | null) => void
    onKeyDown:      (event: React.KeyboardEvent) => void
    searchRef:      React.RefObject<HTMLInputElement | null>
    searchInput?:   string
    focusSearch:    React.FocusEventHandler<HTMLInputElement>
    blurSearch:     React.FocusEventHandler<HTMLInputElement>
    setSearch:      (searchInput: string | undefined) => void
    clearSearch:    (e?: React.MouseEvent) => void
  }

export type SelectItemProps = {
  option: SelectOption
  active: boolean
}

// What an Item (and Option) component is given for each option in the menu.
// Anything else, e.g. the current state, is available from useSelect()
export type SelectItemSlotProps = SelectItemProps & {
  selected: boolean
  onClick: () => void
  onMouseEnter: () => void
}

export type SelectOptionProps = {
  option: SelectOption
  optionObject: SelectOptionObject
  active: boolean
}

export type SelectHeadingProps = {
  option: SelectOptionObject
}

export type SelectSeparatorProps = {
  option: SelectOptionObject
}

export type SelectContentType = React.FC
export type SelectInputType = React.FC
export type SelectSearchType = React.FC
export type SelectMenuType = React.FC
export type SelectItemType = React.ComponentType<SelectItemSlotProps>
export type SelectNoOptionsType = React.FC
export type SelectHeadingType = React.ComponentType<SelectHeadingProps>
export type SelectSeparatorType = React.ComponentType<SelectSeparatorProps>
export type SelectOptionType = React.ComponentType<SelectOptionProps & SelectItemSlotProps>
