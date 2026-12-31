import Context  from '../Context'
import Dropdown from '@/components/Dropdown/Dropdown'
import Item     from './Item'
import Close    from './Close'
import VerticalSort from '@/components/Sortable/Vertical'
import { extract } from '@abw/badger-utils'
import { DataTableSortItem } from '../types'

export const DataTableColumns = Context.Consumer(
  ({
    columns,
    columnOrder=Object.keys(columns),
    columnsText='Columns',
    columnsHelpClick='Click checkbox to show/hide.',
    columnsHelpDrag='Drag handle to order.',
    changeColumnOrder
  }) => {
    const items: DataTableSortItem[] = columnOrder
      .filter( name => columns[name] )
      .map(
        id => extract(columns[id], 'id heading') as DataTableSortItem
      )
    const setOrder = (items: DataTableSortItem[]) => {
      changeColumnOrder(
        items.map( i => String(i.id) )
      )
    }

    return (
      <Dropdown
        right
        iconRight="columns"
        text={columnsText}
        size="small"
        closeOnBlur={false}
        triggerClass="trigger pad-v-none"
      >
        <div className="sortable list vertical">
          <VerticalSort
            items={items}
            Item={Item}
            setOrder={setOrder}
          />
        </div>
        <div className="smaller mar-b-2">
          {columnsHelpClick}<br/>
          {columnsHelpDrag}
        </div>
        <Close/>
      </Dropdown>
    )
  }
)

export default DataTableColumns