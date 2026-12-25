import UISearch from '@/components/Search/Search'
import { useField } from '@abw/badger-form'
import { identity } from '@abw/badger-utils'
import { SearchProps } from '@/components/Search/types'
import { InputSearchFieldExtras } from '../types'

const Search = () => {
  const {
    selectValue = identity,
    setValue,
    onChange,
    value,
    ...props
  } = useField<InputSearchFieldExtras>()
  // The field context is spread into Search.  A few of its properties
  // (initialValue, onLoad, ...) have different types to those that Search
  // expects, but they are compatible at runtime.
  const searchProps = props as unknown as SearchProps
  return (
    <UISearch
      {...searchProps}
      value={value ?? undefined}
      onSelect={option => onChange(selectValue(option))}
      onClear={() => setValue(null)}
    />
  )
}

export default Search