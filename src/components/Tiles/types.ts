import { MaybeTrueOrNumberString } from '@/src/types'

export type TilesCSSProperties = React.CSSProperties & {
  '--tile-min-width'?: string | number
}

export type TilesProps = {
  minWidth?: string | number,
  className?: string
  tilesClass?: string
  gap?: MaybeTrueOrNumberString
  style?: TilesCSSProperties
  children?: React.ReactNode
}

export type TilesComponent = React.FC<TilesProps>
