import { hasValue, isInteger } from '@abw/badger-utils'
import { PropsObject } from '../types'

export function rotateStyle(prop: string, value: string | null | undefined, style: PropsObject={}) {
  // this is a copy so that we don't modify the style we were given
  const result = { ...style }
  if (hasValue(value)) {
    result[prop] = isInteger(value)
      ? `${value}deg`
      : value
  }
  return Object.keys(result).length
    ? result
    : null
}

export interface StringPropsObject {
  [key: string]: string
}

export const extractStyleProps = (
  spec: StringPropsObject,
  props: PropsObject = { },
  more={}
) =>
  ({
    ...Object
      .entries(spec)
      .reduce(
        (style, [key, sprop]) => {
          const value = props[key]
          if (hasValue(value)) {
            style[sprop] = value
          }
          return style
        },
        // a copy so that we don't modify the style we were given
        { ...(props.style as PropsObject | undefined) },
      ),
    ...more
  })
