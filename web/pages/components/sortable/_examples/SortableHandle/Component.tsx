import {
  VerticalSort, SortableHandle, Icon, SortableDataItem, SortableItemProps
} from '@/src/index'

/* START */
import React from 'react'
// PRETEND: import {
// PRETEND:   VerticalSort, SortableHandle, Icon, SortableDataItem, SortableItemProps
// PRETEND: } from '@abw/badger-react-ui

type Animal = SortableDataItem & {
  animal: string
}
const animals: Animal[] = [
  { id: 100, animal: 'Alan Aardvark' },
  { id: 101, animal: 'Brian Badger' },
  { id: 102, animal: 'Colin Camel' },
  { id: 103, animal: 'David Dog' },
]

const Item = ({
  item, setNodeRef, style
}: SortableItemProps<Animal>) =>
  <div
    ref={setNodeRef}
    style={style}
    className="sortable item flex middle border mar-b-2 pad"
  >
    <SortableHandle
      className="pad-h-2"
      aria-label={`Move ${item.animal}`}
    >
      <Icon name="drag"/>
    </SortableHandle>
    {item.animal}
  </div>

const SortableHandleExample = () => {
  const [items, setItems] = React.useState(animals)
  return (
    <div className="sortable list vertical">
      <VerticalSort
        items={items}
        Item={Item}
        setOrder={setItems}
      />
    </div>
  )
}

export default SortableHandleExample
