import { Size } from '@/src/types'
import { WithIconsProps } from '../Icon'
import { Placement } from '@floating-ui/react'
import { IsValidOption, SelectOption, SelectOptionObject, WithIconsRenderer } from '@/src/utils'
import { useTrigger, UseTriggerProps } from '@/src/hooks'
import { DropdownBodyProps, DropdownBodyRef, DropdownBodyStyle, DropdownIconProps, DropdownTriggerProps, DropdownTriggerRef } from '../Dropdown/types'

export type DropdownMenuProps<O extends SelectOption = SelectOption> =
  UseTriggerProps &
  WithIconsProps & {
  options: O[]
  closeOnSelect?: boolean
  bodyClass?: string
  className?: string
  size?: Size
  offset?: number
  right?: boolean
  wide?: boolean
  button?: boolean,
  menuClass?: string
  openClass?: string
  closedClass?: string
  safeAreaClass?: string
  activeClass?: string
  selectedClass?: string
  disabledClass?: string
  optionClass?: string
  headingClass?: string
  separatorClass?: string
  triggerClass?: string
  triggerColor?: string
  triggerSize?: string
  placement?: Placement
  Trigger?: DropdownMenuTriggerType
  Content?: DropdownMenuContentType
  Body?: DropdownMenuBodyType
  Options?: DropdownMenuOptionsType
  Option?: DropdownMenuOptionType
  Heading?: DropdownMenuHeadingType
  Separator?: DropdownMenuSeparatorType,
  validOption?: IsValidOption
  displayOption?: WithIconsRenderer
  onSelect?: (value: O) => void
}

export type DropdownMenuRenderProps =
  Omit<ReturnType<typeof useTrigger>, 'triggerRef' | 'triggerProps'> &
  DropdownMenuProps & {
    dropdownMenuClass: string
    triggerRef: DropdownTriggerRef
    triggerProps: DropdownTriggerProps
    iconProps: DropdownIconProps
    bodyRef: DropdownBodyRef
    bodyStyle: DropdownBodyStyle
    bodyProps: DropdownMenuBodyProps
    safeAreaClass: string
    optionClass: string
    activeClass: string
    selectedClass: string
    disabledClass: string
    headingClass: string
    separatorClass: string
    cursor?: number | null
    setCursor: (index: number) => void
    displayOption: WithIconsRenderer
    validOption: IsValidOption
    selectOption: (option: SelectOption) => void
    selected?: SelectOption
    activeRef: (ref: HTMLElement | null) => void
  }

export type DropdownMenuBodyProps = DropdownBodyProps

export type DropdownMenuOptionProps = {
  option: SelectOption
  active: boolean
  selected: boolean
  onClick: () => void
}

export type DropdownMenuOptionsProps = {
  floatingRef: (node: HTMLElement | null) => void
  floatingStyle: React.CSSProperties
}

export type DropdownMenuHeadingProps = {
  option: SelectOptionObject,
}

export type DropdownMenuSeparatorProps = {
  option: SelectOptionObject,
}

export type DropdownMenuContentType = React.FC
export type DropdownMenuTriggerType = React.FC
export type DropdownMenuBodyType = React.FC
export type DropdownMenuOptionsType = React.FC
export type DropdownMenuOptionType = React.ComponentType<DropdownMenuOptionProps & { onMouseEnter: () => void }>
export type DropdownMenuHeadingType = React.ComponentType<DropdownMenuHeadingProps>
export type DropdownMenuSeparatorType = React.ComponentType<DropdownMenuSeparatorProps>