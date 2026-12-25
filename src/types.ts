export type PropsObject = {
  [key: string]: unknown
}
export type StringPropsObject = {
  [key: string]: string
}

// The standard sizes are listed so that editors can offer them, but any string
// is accepted (e.g. a size defined in your own CSS)
export type Size =
  'smallest' | 'smaller' | 'small' | 'medium' | 'large' | 'larger' | 'largest' |
  `x${number}` |
  (string & Record<never, never>)

export type Nothing = null | undefined
export type MaybeString = string | Nothing
export type MaybeNumberString = number | string | Nothing

export type TrueOrString = boolean | string
export type TrueOrNumberString = boolean | number | string
export type MaybeTrueOrString = TrueOrString | null | undefined
export type MaybeTrueOrNumberString = TrueOrNumberString | null | undefined
export type MaybeNumberFunction = string | ((arg: number) => string)
export type MaybeStringFunction = string | ((arg: string) => string)
export type MaybeAnyStringFunction = string | ((arg: unknown) => string)
export type MaybeNumberStringFunction = string | ((arg: number | string) => string)

export type OnClick = () => void
export type ThisCallback = (that: React.Component) => void

export type PartialWith<T, With extends keyof T> = Partial<T> & Pick<T, With>
export type MaybeWithout<T, Without extends keyof T> = Omit<T, Without> & Partial<Pick<T, Without>>

export type DivHTMLAttrs = React.ComponentPropsWithRef<'div'>
export type InputHTMLAttrs = React.ComponentPropsWithoutRef<'input'>
