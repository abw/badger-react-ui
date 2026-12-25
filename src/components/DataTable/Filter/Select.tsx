import { Select, SelectOption } from '@/src/index'
import { isObject, doNothing } from '@abw/badger-utils'
import { DataTableFilterInputProps } from '../types'

const DataTableFilterSelect = ({
  value,
  setFilter,
  column,
  placeholder
}: DataTableFilterInputProps) =>
  <Select
    value={value as SelectOption}
    onUpdate={doNothing}
    options={column.selectOptions||[]}
    onSelect={
      (option) => setFilter(
        column.selectValue
          ? column.selectValue(option as SelectOption)
          : isObject(option)
            ? option.value
            : option
      )
    }
    placeholder={placeholder}
    wide
  />

export default DataTableFilterSelect