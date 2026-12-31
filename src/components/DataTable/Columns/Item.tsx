import Column from './Column'
import { splitHash } from '@abw/badger-utils'
import { useDataTable } from '../Context'
import { DataTableSortItem } from '../types'
import { SortableItemProps } from '../../Sortable'

// This is defined here, rather than inside DataTableColumns, so that it's the
// same component each time and the items keep the focus when they change
export const DataTableColumnItem = (
  props: SortableItemProps<DataTableSortItem>
) => {
  const { visibleColumns, toggleVisibleColumn, columnsDragLabel } = useDataTable()
  return (
    <Column
      {...props}
      isVisible={splitHash(visibleColumns) as Record<string, boolean>}
      toggleVisibleColumn={toggleVisibleColumn}
      dragLabel={columnsDragLabel}
    />
  )
}

export default DataTableColumnItem
