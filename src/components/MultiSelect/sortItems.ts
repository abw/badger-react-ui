import { SelectOption } from '@/src/utils'
import { MultiSelectSortItem } from './types'

// The selected values as items for Sortable, or for a list that needs keys.  Each is identified by its value,
// and not by its place in the list, so that it's still the same item when it's
// moved or another one is removed.  If a value is there more than once then
// the others have a number added.
export const sortItems = (
  values: SelectOption[],
  optionValue: (option: SelectOption) => unknown
): MultiSelectSortItem[] => {
  const seen = new Map<string, number>()
  return values.map(
    value => {
      const id = String(optionValue(value))
      const n  = (seen.get(id) ?? 0) + 1
      seen.set(id, n)
      return {
        id: JSON.stringify(n > 1 ? [id, n] : [id]),
        value
      }
    }
  )
}

export default sortItems
