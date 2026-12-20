import { Select } from '@/src/index'
import { FALSE, TRUE } from '@/src/constants'
import { doNothing } from '@abw/badger-utils'
import { DataTableFilterInputProps } from '../types'

const DataTableFilterBoolean = ({
  value,
  setFilter,
  column,
  placeholder
}: DataTableFilterInputProps ) =>
  <Select
    options={[
      { value: true,  text: column.trueText  ?? TRUE  },
      { value: false, text: column.falseText ?? FALSE },
    ]}
    wide
    onUpdate={doNothing}
    placeholder={placeholder}
    value={value as boolean | undefined}
    onSelect={option => setFilter(option?.value)}
  />

export default DataTableFilterBoolean