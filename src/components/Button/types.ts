import { WithIconsProps, WithIconsComponent } from '@/components/Icon'
import { MaybeTrueOrNumberString, Size } from '@/src/types'

// includes `ref`, which is passed through to the <button>
export type ButtonHTMLAttrs = React.ComponentPropsWithRef<'button'>
export type ButtonProps = {
  size?: Size,
  color?: string,
  className?: string,
  disabled?: boolean,
  bright?: boolean,
  dark?: boolean,
  outline?: boolean,
  bare?: boolean,
  shaded?: boolean,
  shadow?: MaybeTrueOrNumberString,
  border?: MaybeTrueOrNumberString,
  radius?: MaybeTrueOrNumberString,
  label?: string,
  tabIndex?: number,
  tooltip?: string,
  Content?: WithIconsComponent,
} & WithIconsProps
  & Omit<ButtonHTMLAttrs, 'className'>

export type ButtonComponent = React.FC<ButtonProps>