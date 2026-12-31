import Checkbox from '@/components/Checkbox/Checkbox'
import Icon from '@/components/Icon/Icon'
import { SortableHandle, SortableItemProps } from '@/components/Sortable'
import { DataTableSortColumnExtraProps, DataTableSortItem } from '../types'

const DataTableColumn = ({
  item,
  setNodeRef,
  style,
  toggleVisibleColumn,
  isVisible,
  dragLabel
}: SortableItemProps<DataTableSortItem> & DataTableSortColumnExtraProps) =>
  <div
    ref={setNodeRef}
    style={style}
    className={`sortable item flex middle outline pad-v-none pad-h-1 border mar-b-2 ${item.moved ? 'moved' : ''}`}
  >
    <Checkbox
      className="fluid flex middle no-focus"
      key={item.id}
      checked={isVisible[item.id]|| false}
      onChange={() => toggleVisibleColumn(String(item.id))}
      text={item.heading}
    />
    <SortableHandle
      className="pad-h-2"
      aria-label={dragLabel(item.heading)}
    >
      <Icon name="drag" className="drag-handle"/>
    </SortableHandle>
  </div>

export default DataTableColumn