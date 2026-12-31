import { isObject, isSimple } from '@abw/badger-utils'
import { ObjectWithRenderable, SelectOption } from '@/src/utils'

// The text for a selection, to use in a label.  This is the text displayed for
// it, unless there's a custom displaySelection() that returns an element.
export const selectionText = (
  selection: SelectOption,
  displaySelection: (selection: SelectOption) => unknown
): string => {
  const display = displaySelection(selection)
  if (isSimple(display)) {
    return String(display)
  }
  const { text, label, name, heading } = (
    isObject(selection) ? selection : { text: selection }
  ) as ObjectWithRenderable
  return String(text ?? label ?? name ?? heading ?? '')
}

export default selectionText
