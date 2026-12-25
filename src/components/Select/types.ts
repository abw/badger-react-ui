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
  Partial<Omit<SelectRenderDefaults, 'displayValue' | 'displayOption'>> & {
  options: O[]
  // the value can be an option or just the value of an option
  value?: O | SelectValue
  disabled?: boolean
  wide?: boolean

  // className?: string      // FIXME: vs className (as an add-in?)
  // selectClass?: string    // FIXME: vs className (as an add-in?)
  onUpdate?: (value?: O) => void
  onSelect?: (value?: O) => void,
  displayValue?: (option: O) => string | React.JSX.Element
  displayOption?: (option: O) => string | React.JSX.Element
  findOption?: FindOption
  searchOptions?: SearchOptions
  Content?: SelectContentComponent
  Input?: SelectInputComponent,
  Search?: SelectSearchComponent,
  Menu?: SelectMenuComponent,
  Item?: SelectItemComponent
  NoOptions?: SelectNoOptionsComponent
  Heading?: SelectHeadingComponent
  Separator?: SelectSeparatorComponent
  Option?: SelectOptionComponent
}

export type SelectRenderProps =
  Omit<ReturnType<typeof useTrigger>, 'triggerProps'> &
  Omit<SelectProps, 'displayValue' | 'displayOption'> &
  Omit<SelectRenderDefaults, 'displayValue' | 'displayOption'> & {
    displayValue:   (option: SelectOption) => string | React.JSX.Element
    displayOption:  (option: SelectOption) => string | React.JSX.Element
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

export type SelectContentComponent = React.FC
export type SelectInputComponent = React.FC
export type SelectSearchComponent = React.FC
export type SelectMenuComponent = React.FC
export type SelectItemComponent = React.ComponentType<SelectItemSlotProps>
export type SelectNoOptionsComponent = React.FC
export type SelectHeadingComponent = React.ComponentType<SelectHeadingProps>
export type SelectSeparatorComponent = React.ComponentType<SelectSeparatorProps>
export type SelectOptionComponent = React.ComponentType<SelectOptionProps & SelectItemSlotProps>
