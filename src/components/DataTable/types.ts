import { Alignment, DebugOptions, SelectOption } from '@/src/utils'
import { dataTableModelDefaults, dataTableRenderDefaults } from './defaults'
import { PartialWith } from '@/src/types'
import { MouseEventHandler, ReactNode } from 'react'
import { UseComplexValuesSetters } from '@/src/hooks'
import { PagerProps } from '../Pager/types'
import { SortableDataItem } from '../Sortable'
import type { ObjectSortFunction } from '@abw/badger-utils'

export type DataTableModelDefaults = typeof dataTableModelDefaults
export type DataTableRenderDefaults = typeof dataTableRenderDefaults

export type DataTableProps<R extends object = DataTableRowData> =
  DebugOptions &
  Partial<DataTableModelDefaults> &
  Partial<DataTableRenderDefaults> &
  DataTableCommonProps<R> & {
  rows: R[]
  columns: DataTableColumnsSource<R>,
  storageKey?: string
  // columns: string | unknown    // FIXME
  sortColumn?: string
  sortReverse?: boolean,
  className?: string,
  color?: string,
}

export type DataTableRenderProps =
  // Omit<DataTableProps, 'rows | pageNo | pageSize'> &
  DataTableRenderDefaults &
  DataTableCommonProps &
  DataTableState &
  DataTableStateSetters & {
  columns: DataTableColumns
  page: DataTablePage
  showFilters: boolean
  toggleFilters: MouseEventHandler<HTMLDivElement>
  setFilter: (name: string, value: DataTableFilterValue) => void
  toggleSortColumn: (column: string) => void
  toggleVisibleColumn:  (column: string) => void
  changeColumnOrder: (ids: string[]) => void
  contentClass: string,
  hasFilters: boolean
}

export type DataTableCommonProps<R extends object = DataTableRowData> = {
  scrollX?:       boolean
  onRowClick?:    (row: R, rowIndex: number) => void
  displayTypes?:  DataTableDisplayTypes
  Content?:       DataTableContentComponent
  Header?:        DataTableHeaderComponent
  Body?:          DataTableBodyComponent
  Table?:         DataTableTableComponent
  Headings?:      DataTableHeadingsComponent
  Heading?:       DataTableHeadingComponent
  Filters?:       DataTableFiltersComponent
  Filter?:        DataTableFilterComponent
  Rows?:          DataTableRowsComponent
  Row?:           DataTableRowComponent
  NoRows?:        DataTableNoRowsComponent
  Cell?:          DataTableCellComponent
  Footer?:        DataTableFooterComponent
  Summary?:       DataTableSummaryComponent
  Controls?:      DataTableControlsComponent
  PageSize?:      DataTablePageSizeComponent
  Columns?:       DataTableColumnsComponent
  Filtering?:     DataTableFilteringComponent
  pager?:         PagerProps
}

export type DataTableState = {
  pageNo: number
  pageSize: number
  sortColumn?: string
  sortReverse: boolean
  columnOrder: string[]
  visibleColumns: string[]
  filters: DataTableFilterValues
}
export type DataTableStateSetters = UseComplexValuesSetters<DataTableState>

export type DataTableColumns = Record<string, DataTableColumn>
export type DataTableColumn<R extends object = DataTableRowData> = {
  id: string
  field: string
  type: string
  heading: string
  sortable: boolean
  filterable: boolean
  hidden?: boolean
  align?: Alignment
  right?: boolean
  center?: boolean
  /** the options for a `select` filter */
  selectOptions?: SelectOption[]
  selectValue?: (option: SelectOption) => DataTableFilterValue
  filterComponent?: DataTableFilterInputComponent
  filterPlaceholder?: string
  filterType?: string
  filter?: DataTableFilterFn
  className?: string | ((props: DataTableCellClassProps) => string)
  trueText?: string
  falseText?: string
  display?: DataTableCellDisplayFn<R>
  /** the opposite of `hidden` */
  visible?: boolean
  /** a custom function used to sort the rows by this column */
  sort?: ObjectSortFunction
  // Any other properties are kept on the column and are available to display
  // functions, filters, etc.  The downside is that a misspelt option is not
  // reported.  The named properties above are all type checked.
  [key:string]: unknown
}

export type DataTableCellClassProps = {
  row: DataTableRowData
  column: DataTableColumn
  value: unknown,
  name: string,
  rowIndex: number
  cellIndex: number
}

export type DataTableColumnSource<R extends object = DataTableRowData> =
  string |
  DataTableColumnSourceObject<R>

export type DataTableColumnSourceObject<R extends object = DataTableRowData> =
  PartialWith<DataTableColumn<R>, 'field'> &
  {
    label?: string    // old name for heading
  }

export type DataTableColumnsSource<R extends object = DataTableRowData> =
  string |
  DataTableColumnSource<R>[] |
  Record<
    string,
    boolean |
    // When specifying columns as an object the value can be an object that
    // doesn't include the field, as that's assumed from the key
    // (not MaybeWithout/Omit: Omit discards the known keys of a type that has
    // an index signature, which would leave display untyped)
    Partial<DataTableColumn<R>> & { label?: string }
  >

export type DataTableSortColumnPair = [string|undefined, boolean]
export type DataTableFilterValue = boolean | string | number | undefined
export type DataTableFilterValues = Record<string, DataTableFilterValue>
export type DataTableFilterInputProps = {
  value: unknown
  type?: string,
  placeholder?: string
  column: DataTableColumn
  setFilter: (value: DataTableFilterValue) => void
}
export type DataTableFilterProps = {
  name: string
  column: DataTableColumn
}

export type DataTableSortProps = {
  rows: DataTableRowsData,
  columns: DataTableColumns,
  sortColumn?: string,
  sortReverse?: boolean
}

export type DataTableSortItem = SortableDataItem & {
  heading: string
}

export type DataTableSortColumnExtraProps =  {
  toggleVisibleColumn: (column: string) => void
  isVisible: Record<string, boolean>
  dragLabel: (heading: string) => string
}

export type DataTableHeadingProps = {
  name: string
  column: DataTableColumn
}

export type DataTableRowProps = {
  row: DataTableRowData
  rowIndex: number
  rowClass?: string
}

export type DataTableDisplayTypes = Record<string, DataTableCellDisplayFn>
// The row type R is inferred from the rows passed to <DataTable>, so a column's
// display function receives a typed row.  It can return anything React renders.
export type DataTableCellDisplayFn<R extends object = DataTableRowData> =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (props: DataTableCellDisplayFnProps<any, R>) => ReactNode
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DataTableCellDisplayFnProps<V=any, R extends object = DataTableRowData> = {
  value: V,
  row: R,
  column: DataTableColumn<R>
  [key:string]: unknown
}

export type DataTableFilterTypes= Record<string, DataTableFilterFn>
export type DataTableFilterFn = (props: DataTableFilterFnProps) => boolean
export type DataTableFilterFnSearch = string | number | boolean
export type DataTableFilterFnProps = {
  value: unknown
  search: DataTableFilterFnSearch
  row?: DataTableRowData
  field?: string
}

export type DataTableCellProps = {
  row: DataTableRowData
  rowIndex: number
  cellIndex: number
  cellClass?: string
  column: DataTableColumn
  name: string,
  field: string,
  value?: unknown
}

export type DataTableRowData = Record<string, unknown>
export type DataTableRowsData = DataTableRowData[]

export type DataTablePage = {
  pageSize: number
  pages: number
  page: number
  pageNo: number
  total: number
  firstIndex: number
  lastIndex: number
  firstPage: number
  lastPage: number
  thisSize: number
  from: number
  to: number
  all: boolean
  one: boolean
  none: boolean
  rows: DataTableRowsData
}

export type DataTableContentComponent      = React.FC
export type DataTableHeaderComponent       = React.FC
export type DataTableBodyComponent         = React.FC
export type DataTableTableComponent        = React.FC
export type DataTableFooterComponent       = React.FC
export type DataTableSummaryComponent      = React.FC
export type DataTableControlsComponent     = React.FC
export type DataTablePageSizeComponent     = React.FC
export type DataTableColumnsComponent      = React.FC
export type DataTableFilteringComponent    = React.FC
export type DataTableFilterInputComponent  = React.FC<DataTableFilterInputProps>
export type DataTableHeadingsComponent     = React.FC
export type DataTableFiltersComponent      = React.FC
export type DataTableFilterComponent       = React.FC
export type DataTableRowsComponent         = React.FC
export type DataTableRowComponent          = React.FC
export type DataTableNoRowsComponent       = React.FC
export type DataTableCellComponent         = React.FC
export type DataTableHeadingComponent      = React.FC
