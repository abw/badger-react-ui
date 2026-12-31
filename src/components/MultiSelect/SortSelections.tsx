import Context       from './Context'
import Sortable      from '@/components/Sortable/Sortable'
import SortSelection from './SortSelection'
import sortItems     from './sortItems'
import { MultiSelectSortItem } from './types'

export const MultiSelectSortSelections = Context.Consumer(
  ({
    values,
    optionValue,
    setValuesOrder,
    selectionsClass='selections',
  }) => {
    if (! values?.length) {
      return (
        <div className={selectionsClass}>
        </div>
      )
    }
    const setOrder = (items: MultiSelectSortItem[]) =>
      setValuesOrder(
        items.map( item => item.value )
      )

    return (
      <div className={selectionsClass}>
        <Sortable
          items={sortItems(values, optionValue)}
          Item={SortSelection}
          setOrder={setOrder}
        />
      </div>
    )
  }
)

export default MultiSelectSortSelections
