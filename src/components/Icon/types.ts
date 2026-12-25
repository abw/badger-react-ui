import { SizeColorProps } from '@/src/utils'
import { MouseEventHandler, ReactNode } from 'react'

// An icon is hidden from screen readers unless it has one of these
export type IconLabelProps = {
  title?: string,               // also displayed as a tooltip
  'aria-label'?: string,
  'aria-labelledby'?: string,
}

export type IconProps = SizeColorProps & IconLabelProps & {
  name: string,
  path?: string,
  type?: string,
  style?: string | object,
  transform?: string | object,
  fixedWidth?: boolean,
  fallback?: string | false,    // icon to use if there's an error, false to throw it
  onClick?: MouseEventHandler<SVGSVGElement>
}

export type IconsProps = Omit<IconProps, 'name' | 'fallback' | keyof IconLabelProps> & {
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