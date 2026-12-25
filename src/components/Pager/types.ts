import { OnClick, Size } from '@/src/types'

export type PagerLabeller = (n?: number) => string

export type PagerContextProps = {
  pages: number
  setPage: (n: number) => void,
  page?: number
  className?: string
  size?: Size
  color?: string
  label?: string
  buttonClass?: string
  prevClass?: string
  prevIcon?: string
  prevLabel?: PagerLabeller
  nextClass?: string
  nextIcon?: string
  nextLabel?: PagerLabeller
  pageClass?: string
  pageLabel?: PagerLabeller
  pagesClass?: string
  showFirstLast?: boolean
  currentPageClass?: string
  pageSeparatorClass?: string
  pageSeparator?: React.ReactNode
  Page?: PagerPageComponent
  Pages?: PagerPagesComponent
  Separator?: PagerSeparatorComponent
  Previous?: PagerPreviousComponent
  Next?: PagerNextComponent
}

export type PagerPageProps = {
  page?: number
  pageNo?: number | null
  text?: string | number | null
  className?: string
  current?: boolean
  disabled?: boolean
  onClick?: OnClick
}


export type PagerContextRenderProps = PagerContextProps & {
  firstPage: number
  firstPageNo: number
  lastPage: number
  lastPageNo: number
  pageNo: number | null
  prevPage: number | null
  prevPageNo: number | null
  nextPage: number | null
  nextPageNo: number | null
}

export type PagerProps = PagerContextProps & {
  Content?: PagerContentComponent
}
export type PagerPageComponent = React.ComponentType<PagerPageProps>
export type PagerSeparatorComponent = React.FC
export type PagerPagesComponent = React.FC
export type PagerPreviousComponent = React.FC
export type PagerNextComponent = React.FC
export type PagerContentComponent = React.FC
export type PagerComponent = React.FC<PagerProps>
