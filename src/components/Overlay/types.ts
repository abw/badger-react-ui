import { OnClick } from '@/src/types'

export type OverlayProps = {
  color?: string
  className?: string
  light?: boolean
  dark?: boolean
  fixed?: boolean
  style?: React.CSSProperties
  onClick?: OnClick
  children?: React.ReactNode
}

export type OverlayComponent = React.FC<OverlayProps>