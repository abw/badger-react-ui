import Context from './Context'
import WithIcons from '@/components/Icon/WithIcons'
import selectionText from './selectionText'
import { useRef } from 'react'
import { buttonKeyDown } from '@/src/utils'
import { MultiSelectUnselectProps } from './types'

// The icon that removes a selection.  Clicking anywhere on the selection does
// the same thing, but this is the part that can be focussed.
export const MultiSelectUnselect = Context.Consumer<MultiSelectUnselectProps>(
  ({
    selection,
    contentRef,
    displaySelection,
    unselectMultiOption,
    unselectIcon,
    unselectClass,
    unselectLabel
  }) => {
    const ref = useRef<HTMLSpanElement>(null)

    // Move the focus before this is removed so that it isn't lost: to the next
    // selection, or the previous one, or the select input if it's the only one
    const moveFocus = () => {
      const content = contentRef.current
      const buttons = [
        ...content?.querySelectorAll<HTMLElement>('[data-unselect]') ?? []
      ]
      const index = buttons.findIndex( button => button === ref.current )
      const next  = buttons[index + 1]
        ?? buttons[index - 1]
        ?? content?.querySelector<HTMLElement>('[tabindex="0"]')
      next?.focus()
    }

    const unselect = () => {
      moveFocus()
      unselectMultiOption(selection)
    }

    return (
      <span
        ref={ref}
        role="button"
        tabIndex={0}
        className={unselectClass}
        aria-label={unselectLabel(selectionText(selection, displaySelection))}
        onKeyDown={buttonKeyDown(unselect)}
        onClick={
          event => {
            // the selection has its own onClick that would remove it again
            event.stopPropagation()
            unselect()
          }
        }
        data-unselect
      >
        <WithIcons iconRight={unselectIcon}/>
      </span>
    )
  }
)

export default MultiSelectUnselect
