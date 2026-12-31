import { useContext } from 'react'
import SortableHandleContext from './HandleContext'
import { classes } from '@/src/utils/classes'
import { SortableHandleProps } from './types'

/**
 * A handle to go inside the `Item` for a {@link Sortable} component.  The item
 * is dragged by the handle, and it's the handle that has the focus when using
 * the keyboard.
 *
 * Example:
 * ```tsx
 * const Item = ({ item, setNodeRef, style }: SortableItemProps<Animal>) =>
 *   <div ref={setNodeRef} style={style} className="sortable item">
 *     <SortableHandle aria-label={`Move ${item.animal}`}>
 *       <Icon name="drag"/>
 *     </SortableHandle>
 *     {item.animal}
 *   </div>
 * ```
 */
export const SortableHandle = ({
  className,
  handleClass='sortable-handle',
  ...props
}: SortableHandleProps) => {
  // There isn't a context when an item is displayed in an Overlay
  const handle = useContext(SortableHandleContext)
  return (
    <div
      ref={handle?.setActivatorNodeRef}
      className={classes(handleClass, className)}
      {...handle?.attributes}
      {...handle?.listeners}
      {...props}
    />
  )
}

export default SortableHandle
