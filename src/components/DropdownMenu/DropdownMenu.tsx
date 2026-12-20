import Context          from './Context'
import DropdownContent  from './Content'
import { Themed }       from '@/src/Theme'
import { DropdownMenuProps } from './types'
import { SelectOption } from '@/src/utils'

function DropdownMenu<O extends SelectOption = SelectOption>({
  Content=DropdownContent,
  ...props
}: DropdownMenuProps<O>) {
  return (
    <Context.Provider {...props as DropdownMenuProps}>
      <Content/>
    </Context.Provider>
  )
}

export default Themed(DropdownMenu, 'DropdownMenu')

