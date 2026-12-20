import { StyleProps } from '@/src/utils/classes'
import { CSSProperties, ReactNode } from 'react'
import { MaybeTrueOrNumberString, PropsObject } from '../types'

// Div, Flex and Grid treat any other property as a CSS class flag, e.g.
// <Div flex center>, so unlike most components they accept arbitrary props
export type ClassFlagProps = PropsObject

export type DivProps = StyleProps & ClassFlagProps & {
  style?: CSSProperties
  content?: ReactNode
  children?: ReactNode
}

export type FlexProps = StyleProps & ClassFlagProps & {
  children?: ReactNode
}

export type GridProps = StyleProps & ClassFlagProps & {
  gap?: MaybeTrueOrNumberString
  children?: ReactNode
}


export type DivComponent = React.FC<DivProps>
export type FlexComponent = React.FC<FlexProps>
export type GridComponent = React.FC<GridProps>