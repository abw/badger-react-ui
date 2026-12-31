import { createContext } from 'react'
import { SortableHandleContextValue } from './types'

// What a SortableHandle needs from the SortableItem that it's in.  It isn't
// passed to the Item as properties because most of them add any extra ones to
// an HTML element, and React would warn about a function that isn't an event
// handler.
export const SortableHandleContext = createContext<SortableHandleContextValue | null>(null)

export default SortableHandleContext
