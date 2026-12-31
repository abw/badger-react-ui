import Context from './Context'
import MultiSelectUnselect from './Unselect'
import { MultiSelectSelectionProps } from './types'

export const MultiSelectSelection = Context.Consumer<
  MultiSelectSelectionProps
>(
  ({
    selection,
    displaySelection,
    unselectMultiOption,
    selectionClass,
    dragHandle
  }) =>
    <div
      className={selectionClass}
      onClick={() => unselectMultiOption(selection)}
    >
      {dragHandle}
      {displaySelection(selection)}
      <MultiSelectUnselect selection={selection}/>
    </div>
)

export default MultiSelectSelection
