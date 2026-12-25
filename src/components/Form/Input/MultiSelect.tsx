import UIMultiSelect from '@/components/MultiSelect/MultiSelect'
import { useField } from '@abw/badger-form'
import { identity, hasValue, isArray } from '@abw/badger-utils'
import { doNothing } from '@abw/badger-utils'
import { SelectOption } from '@/src/utils'
import { InputMultiSelectFieldExtras } from '../types'

const MultiSelect = () => {
  const {
    selectValue = identity,
    onUpdate = doNothing,
    value,
    onChange,
    ...props
  } = useField<InputMultiSelectFieldExtras>()

  return (
    <UIMultiSelect
      {...props}
      values={
        (
          hasValue(value)
            ? isArray(value)
              ? value
              : String(value).length
                ? [value]
                : [ ]
            : [ ]
        ) as SelectOption[]
      }
      onUpdate={onUpdate}
      onChange={
        values => onChange(
          values.map(selectValue)
        )
      }
    />
  )
}

export default MultiSelect