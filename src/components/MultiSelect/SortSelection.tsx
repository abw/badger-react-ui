import Icon             from '@/components/Icon/Icon'
import DefaultSelection from './Selection'
import { useMultiSelect } from './Context'
import { MultiSelectSortItem } from './types'
import { SortableItemProps } from '../Sortable'

// This is defined here, rather than inside MultiSelectSortSelections, so that
// it's the same component each time and the items keep the focus when they change
export const MultiSelectSortSelection = ({
  item,
  setNodeRef,
  style,
  listeners,
  ...props
}: SortableItemProps<MultiSelectSortItem>) => {
  const {
    dragIcon='move',
    dragIconClass='drag-icon',
    Selection=DefaultSelection,
  } = useMultiSelect()
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`sortable item ${item.moved ? 'moved' : ''}`}
      {...props}
    >
      <Selection
        selection={item.value}
        dragHandle={
          <div className={dragIconClass} {...listeners}>
            <Icon name={dragIcon}/>
          </div>
        }
      />
    </div>
  )
}

export default MultiSelectSortSelection
