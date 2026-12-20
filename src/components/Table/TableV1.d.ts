import { FC } from 'react'

// TableV1 is the original table, kept as JSX for backwards compatibility.
// Its props are not typed, use `Table` for that.
declare const TableV1: FC<Record<string, unknown>>
export default TableV1
