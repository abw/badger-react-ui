import Context from './Context'
import DefaultOption from './Option.jsx'
import DefaultSelect from '@/components/Select/Select'
import DefaultSelections from './Selections'
import DefaultSortSelections from './SortSelections'
import { doNothing } from '@abw/badger-utils'
import { SelectOption } from '@/src/utils/option'

export const MultiSelectContent = Context.Consumer(
  ({
    contentClass,
    contentRef,
    sortable,
    Option=DefaultOption,
    Select=DefaultSelect,
    Selections=DefaultSelections,
    SortSelections=DefaultSortSelections,
    options,
    onSelect,
    search,
    select
  }) =>
    <div ref={contentRef} className={contentClass}>
      <Select
        search={search}
        options={options}
        onUpdate={doNothing}
        onSelect={option => onSelect(option as SelectOption)}
        displayOption={
          option => <Option option={option as SelectOption}/>
        }
        {...select}
      />
      { sortable
        ? <SortSelections/>
        : <Selections/>
      }
    </div>
)

export default MultiSelectContent
