import Context from './Context'
import MultiSelectContent from './Content.js'
import { Themed } from '@/src/Theme'
import { MultiSelectProps } from './types.js'
import { SelectOption } from '@/src/utils'

function MultiSelect<O extends SelectOption = SelectOption>({
  Content=MultiSelectContent,
  ...props
}: MultiSelectProps<O>) {
  return (
    <Context.Provider {...props as MultiSelectProps}>
      <Content/>
    </Context.Provider>
  )
}

const ThemedMultiSelect = Themed(MultiSelect, 'MultiSelect')
export default ThemedMultiSelect