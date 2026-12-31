import { ReactNode, useRef, useState } from 'react'
import SortableContent from './Content'
import SortableContext from './Context'
import { SortableDataItem, SortableProps } from './types'

// Separates the properties for the context, those for the content and any
// extra ones, which are passed on to the List, the Item and the Overlay
const splitProps = <T extends SortableDataItem>({
  items, setOrder, List, Item,
  direction, options, modifiers, strategy, Overlay,
  ...extra
}: SortableProps<T>) => ({
    context: {
      items, setOrder, direction, options, modifiers, strategy, Overlay,
      overlayProps: extra
    },
    content: { items, List, Item, itemProps: extra }
  })

export const useSortable = <T extends SortableDataItem = SortableDataItem>(
  props: SortableProps<T>
) => {
  const latest = useRef(props)
  latest.current = props

  // The components are only created once.  If there were new ones for each
  // render then React would discard all the items and create them again, and
  // they would lose the focus and any state.  So they read the latest
  // properties, and are rendered again whenever the caller is.
  const [components] = useState(
    () => ({
      Context: ({ children }: { children: ReactNode }) =>
        <SortableContext<T> {...splitProps(latest.current).context}>
          { children }
        </SortableContext>,
      Content: () =>
        <SortableContent<T> {...splitProps(latest.current).content}/>
    })
  )
  return components
}

export default useSortable
