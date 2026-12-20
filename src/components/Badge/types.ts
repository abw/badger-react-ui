import { DivHTMLAttrs, MaybeTrueOrNumberString, Size } from '@/src/types'
import { WithIconsProps, WithIconsComponent } from '../Icon'

export type BadgeProps = {
  size?: Size,
  color?: string,
  compact?: boolean,
  className?: string,
  tag?: boolean,
  shadow?: MaybeTrueOrNumberString,
  border?: MaybeTrueOrNumberString,
  radius?: MaybeTrueOrNumberString,
  tooltip?: string,
  label?: string,
  prefix?: string,
  suffix?: string,
  prefixClass?: string,
  suffixClass?: string,
  Prefix?: BadgePrefixComponent,
  Suffix?: BadgeSuffixComponent,
  Content?: WithIconsComponent,
} & WithIconsProps
  & Omit<
      DivHTMLAttrs,
      'className' | 'name' | 'onClick'
    >

export type BadgePrefixProps = {
  prefix: string
  prefixClass?: string
}

export type BadgeSuffixProps = {
  suffix: string
  suffixClass?: string
}

export type BadgePrefixComponent = React.FC<BadgePrefixProps>
export type BadgeSuffixComponent = React.FC<BadgeSuffixProps>