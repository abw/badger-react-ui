import Context       from './Context'
import SelectContent from './Content'
import { Themed }    from '@/src/Theme'
import { SelectProps } from './types.js'
import { SelectOption } from '@/src/utils'

function Select<O extends SelectOption = SelectOption>({
  Content=SelectContent,
  ...props
}: SelectProps<O>) {
  return (
    <Context.Provider {...props as SelectProps}>
      <Content/>
    </Context.Provider>
  )
}

const ThemedSelect = Themed(Select, 'Select')
export default ThemedSelect