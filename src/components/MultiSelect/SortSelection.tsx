import Icon             from '@/components/Icon/Icon'
import DefaultSelection from './Selection'
import selectionText    from './selectionText'
import { useMultiSelect } from './Context'
import { MultiSelectSortItem } from './types'
import { SortableHandle, SortableItemProps } from '../Sortable'
import { stopPropagation } from '@/src/utils'

// This is defined here, rather than inside MultiSelectSortSelections, so that
// it's the same component each time and the items keep the focus when they change
export const MultiSelectSortSelection = ({
  item,
  setNodeRef,
  style
}: SortableItemProps<MultiSelectSortItem>) => {
  const {
    dragIcon='move',
    dragIconClass='drag-icon',
    dragLabel,
    displaySelection,
    Selection=DefaultSelection,
  } = useMultiSelect()
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`sortable item ${item.moved ? 'moved' : ''}`}
    >
      <Selection
        selection={item.value}
        dragHandle={
          <SortableHandle
            className={dragIconClass}
            aria-label={dragLabel(selectionText(item.value, displaySelection))}
            onClick={stopPropagation}  // clicking on a selection removes it
          >
            <Icon name={dragIcon}/>
          </SortableHandle>
        }
      />
    </div>
  )
}

export default MultiSelectSortSelection
