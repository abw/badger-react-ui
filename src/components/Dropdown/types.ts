import { Size } from '@/src/types'
import { Placement } from '@floating-ui/react'
import { WithIconsProps } from '../Icon'
import { useTrigger, UseTriggerProps } from '@/src/hooks'
import { CSSProperties } from 'react'

export type DropdownProps =
  UseTriggerProps &
  WithIconsProps & {
  bodyClass?: string
  content?: React.ReactNode
  children?: React.ReactNode
  className?: string
  size?: Size
  offset?: number
  right?: boolean
  wide?: boolean
  button?: boolean,
  openClass?: string
  closedClass?: string
  safeAreaClass?: string
  triggerClass?: string
  triggerColor?: string
  triggerSize?: string
  noContent?: string
  placement?: Placement
  Trigger?: DropdownTriggerComponent
  Content?: DropdownContentComponent
  Body?: DropdownBodyComponent
}

export type DropdownTriggerRef = (trigger: Element | null) => void
export type DropdownBodyRef = (body: HTMLElement | null) => void
export type DropdownBodyStyle = CSSProperties
export type DropdownBodyProps = {
  className: string
  ref: DropdownBodyRef,
  style: DropdownBodyStyle,
  onMouseEnter: () => void,
  onMouseLeave: () => void,
}
export type DropdownTriggerProps =
  Omit<ReturnType<typeof useTrigger>['triggerProps'], 'ref'> & {
  className: string,
  ref: DropdownTriggerRef
  tabIndex: number
}
export type DropdownIconProps = WithIconsProps

export type DropdownRenderProps =
  Omit<ReturnType<typeof useTrigger>, 'triggerRef' | 'triggerProps'> &
  DropdownProps & {
    dropdownClass: string
    triggerRef: DropdownTriggerRef
    triggerProps: DropdownTriggerProps
    bodyRef: DropdownBodyRef
    bodyStyle: DropdownBodyStyle
    bodyProps: DropdownBodyProps
    safeAreaClass: string,
    iconProps: DropdownIconProps
  }

export type DropdownContentComponent = React.FC
export type DropdownTriggerComponent = React.FC
export type DropdownBodyComponent = React.FC