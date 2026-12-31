import { ENTER, SPACE } from '@/src/constants'

export const stopPropagation = (e: React.MouseEvent) =>
  e?.stopPropagation()

/**
 * Returns an `onKeyDown` handler which makes an element with `role="button"`
 * respond to the keyboard like a `<button>` does.  Keys pressed in another
 * element inside it (e.g. an `<input>`) are ignored, as are the repeated events
 * from a key being held down.
 *
 * @example
 * <div role="button" tabIndex={0} onClick={toggle} onKeyDown={buttonKeyDown(toggle)}>
 */
export const buttonKeyDown = (onPress: () => void) =>
  (event: React.KeyboardEvent) => {
    if (event.target !== event.currentTarget) {
      return
    }
    if (event.key === ENTER || event.key === SPACE) {
      // stop the space key from scrolling the page
      event.preventDefault()
      if (! event.repeat) {
        onPress()
      }
    }
  }