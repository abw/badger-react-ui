import { ComponentType, FC, JSXElementConstructor } from 'react'
import { Theme, Themed as BaseThemed } from '@abw/react-one-louder'

type ThemedFunction = {
  // Called with just a component the wrapped component has exactly the same
  // type as the original: its props, and any type parameters (e.g. the row
  // type of a `Table`), are preserved.
  <C extends JSXElementConstructor<never>>(Component: C, name?: string): C
  // Called with the type of the props, e.g. Themed<IconProps>(...)
  <Props extends object>(Component: ComponentType<Props>, name?: string): FC<Props>
}

/**
 * Wrap a component so that its props can be themed.
 */
export const Themed = BaseThemed as ThemedFunction

export { Theme }
