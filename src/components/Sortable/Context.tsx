import { ReactNode, useState } from 'react'
import { SortableDataItem, SortableDirections, SortableProps } from './types'
import {
  DndContext, closestCenter,
  KeyboardSensor, PointerSensor,
  useSensor, useSensors, DragOverlay,
  DragStartEvent,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext as DndSortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
  restrictToParentElement, restrictToWindowEdges,
  restrictToVerticalAxis, restrictToHorizontalAxis
} from '@dnd-kit/modifiers'

const directions: SortableDirections = {
  default: {
    modifiers: [restrictToParentElement],
    strategy: rectSortingStrategy,
  },
  vertical: {
    modifiers: [restrictToVerticalAxis, restrictToWindowEdges, restrictToParentElement],
    strategy: verticalListSortingStrategy
  },
  horizontal: {
    modifiers: [restrictToHorizontalAxis, restrictToWindowEdges, restrictToParentElement],
    strategy: horizontalListSortingStrategy
  }
}

export type SortableContextProps<
  T extends SortableDataItem = SortableDataItem
> = Pick<
  SortableProps<T>,
  'items' | 'setOrder' | 'direction' | 'options' | 'modifiers' | 'strategy' | 'Overlay'
> & {
  overlayProps: Record<string, unknown>
  children: ReactNode
}

// The part that handles the dragging, which goes around the items
export const SortableContext = <T extends SortableDataItem = SortableDataItem>({
  items,
  setOrder,
  direction = 'default',
  options = directions[direction] || directions.default,
  modifiers = options.modifiers,
  strategy = options.strategy,
  Overlay,
  overlayProps,
  children
}: SortableContextProps<T>) => {
  const [activeIndex, setActiveIndex] = useState<number|null>(null)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const index = items.findIndex(
      item => item.id === event.active.id
    )
    setActiveIndex(index)
  }

  const handleDragCancel = () =>
    setActiveIndex(null)

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveIndex(null)
    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex( item => item.id === active.id )
      const newIndex = items.findIndex( item => item.id === over.id )
      items[oldIndex].moved = true
      setOrder(arrayMove(items, oldIndex, newIndex))
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragCancel={handleDragCancel}
      onDragEnd={handleDragEnd}
      modifiers={modifiers}
    >
      <DndSortableContext
        items={items}
        strategy={strategy}
      >
        { children }
      </DndSortableContext>
      { Overlay && activeIndex !== null &&
      <DragOverlay>
        <Overlay index={activeIndex} {...overlayProps}/>
      </DragOverlay>
      }
    </DndContext>
  )
}

export default SortableContext
