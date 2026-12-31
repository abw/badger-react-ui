import { ButtonProps } from '@/components/Button'
import { IconNameOrProps } from '@/components/Icon'
import { OnClick } from '@/src/types'
import { ReactNode } from 'react'

export type ConfirmProps = {
  initiallyRevealed?: boolean
  open?: boolean
  confirmIcon?: IconNameOrProps
  confirmText?: string
  confirmColor?: string
  confirmClass?: string
  cancelIcon?: IconNameOrProps
  cancelText?: string
  cancelColor?: string
  cancelClass?: string
  text?: string,
  color?: string
  icon?: IconNameOrProps
  iconRight?: IconNameOrProps | false
  iconLeft?: IconNameOrProps | false
  disabled?: boolean
  title?: ReactNode
  header?: ReactNode
  prompt?: ReactNode
  buttonsClass?: string
  className?: string
  modal?: boolean
  modalClass?: string
  onClick?: OnClick
} & ConfirmButtonsProps

export type ConfirmButtonsProps = {
  buttonClass?: string
  cancel?: ButtonProps
  confirm?: ButtonProps,
}

export type ConfirmModalProps = {
  isVisible?: boolean
  title?: ReactNode
  header?: ReactNode
  prompt?: ReactNode
  modalClass?: string
} & ConfirmButtonsProps

export type ConfirmComponent = React.FC<ConfirmProps>
export type ConfirmModalComponent = React.FC<ConfirmModalProps>
export type ConfirmButtonsComponent = React.FC<ConfirmButtonsProps>
