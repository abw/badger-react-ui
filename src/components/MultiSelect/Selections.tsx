import Context  from './Context'
import MultiSelectSelection from './Selection.js'
import sortItems from './sortItems'

export const MultiSelectSelections = Context.Consumer(
  ({
    values,
    optionValue,
    selectionsClass='selections',
    Selection=MultiSelectSelection,
  }) =>
    <div className={selectionsClass}>
      { sortItems(values, optionValue).map(
        ({ id, value }) =>
          <Selection
            key={id}
            selection={value}
          />
      )}
    </div>
)

export default MultiSelectSelections
