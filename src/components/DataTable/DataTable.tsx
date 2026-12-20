import Context          from './Context'
import DataTableContent from './Content'
import { Themed }       from '@/src/Theme'
import { DataTableProps, DataTableRowData } from './types'

function DataTable<R extends object = DataTableRowData>({
  Content=DataTableContent,
  ...props
}: DataTableProps<R>) {
  return (
    <Context.Provider {...props as DataTableProps}>
      <Content/>
    </Context.Provider>
  )
}

export default Themed(DataTable, 'DataTable')

