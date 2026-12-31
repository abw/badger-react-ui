import SortableItem from './SortableItem'
import { SortableDataItem, SortableListComponent, SortableProps } from './types'

const DefaultList: SortableListComponent = ({ children }) => children

export type SortableContentProps<
  T extends SortableDataItem = SortableDataItem
> = Pick<SortableProps<T>, 'items' | 'List' | 'Item'> & {
  itemProps: Record<string, unknown>
}

// The list of items, which goes inside the context
export const SortableContent = <T extends SortableDataItem = SortableDataItem>({
  items,
  List = DefaultList,
  Item,
  itemProps
}: SortableContentProps<T>) =>
    <List {...itemProps}>
      { items.map(
        item =>
          <SortableItem<T>
            key={item.id}
            id={item.id}
            item={item}
            Item={Item}
            {...itemProps}
            role="drag"
          />
      )}
    </List>

export default SortableContent
