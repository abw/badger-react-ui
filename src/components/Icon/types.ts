import { SizeColorProps } from '@/src/utils'
import { ReactNode } from 'react'

export type IconProps = SizeColorProps & {
  name: string,
  path?: string,
  type?: string,
  style?: string | object,
  transform?: string | object,
  fixedWidth?: boolean,
  onClick?: (e: MouseEvent) => void
}

export type IconsProps = Omit<IconProps, 'name'> & {
  names: string,
}

export type WithIconsProps = {
  icon?: string
  iconClass?: string
  iconLeft?: string | false
  iconLeftClass?: string
  iconLeftRotate?: number
  iconRight?: string | false
  iconRightClass?: string
  iconRightRotate?: number
  spanText?: boolean
  spanClass?: string
  text?: ReactNode
  children?: React.ReactNode | undefined
}

export type WithIconsComponent = React.FC<WithIconsProps>