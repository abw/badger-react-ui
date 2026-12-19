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

// Themed() loses the type parameter, so restore it: the row type R is
// inferred from the rows prop and is passed to column display functions
export default Themed(DataTable, 'DataTable') as typeof DataTable

