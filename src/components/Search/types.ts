import { RenderableValue } from '@/src/utils'
import { DebugOptions } from '@/src/utils/debug'

export type SearchResult = RenderableValue & {
  id?: string | number
  value?: string | number | boolean | object
}
export type SearchResults = Array<SearchResult> | null

// The type of a result, R, is inferred from what onSearch() returns, and is
// the type of the result that is passed to onSelect(), displayValue() and
// displayResult().  It defaults to SearchResult.
export type SearchProps<R extends SearchResult = SearchResult> = DebugOptions & {
  children?: React.ReactNode
  onSearch: SearchOnSearch<R>
  value?: R
  initialValue?: string
  minLength?: number
  debounceTime?: number
  disabled?: boolean
  placeholder?: string
  searchIcon?: string
  searchingIcon?: string
  clearIcon?: string
  inputsClass?: string
  prefixClass?: string
  suffixClass?: string
  inputType?: string
  inputClass?: string
  resultsClass?: string
  resultClass?: string
  activeClass?: string
  noResults?: string
  noResultsClass?: string
  errorClass?: string
  /** @deprecated alias for `autoComplete` */
  autocomplete?: React.HTMLInputAutoCompleteAttribute
  autoComplete?: React.HTMLInputAutoCompleteAttribute
  onLoad?: SearchThisCallback
  onUnload?: SearchThisCallback
  onFocus?: () => void
  onBlur?: () => void
  onClear?: () => void
  onReset?: () => void
  onSelect?: SearchResultCallback<R>
  displayValue?: SearchValueRender<R>
  displayResult?: SearchResultRender<R>
  Content?: SearchContentComponent
  Input?: SearchInputComponent
  Results?: SearchResultsComponent
  Result?: SearchResultComponent
  NoResults?: SearchNoResultsComponent
  Error?: SearchErrorComponent
}

export type SearchState = {
  search?: string
  input?: string
  value?: SearchResult
  cursor?: number
  error?: string | null
  searching: boolean
  hasFocus?: boolean
  results?: SearchResults
  result?: unknown
}

export type SearchActions = {
  onFocus: () => void
  onBlur: () => void
  onKeyDown: React.KeyboardEventHandler
  onChange: React.ChangeEventHandler<HTMLInputElement>
  selectResult: (value: SearchResult) => void
  setCursor: (cursor: number) => void
  selectCursor: () => void
  resultsRef: (ref: HTMLDivElement | null) => void
  activeRef: (ref: HTMLDivElement | null) => void
  clear: () => void
  reset: () => void
}

// Everything that is made available to consumers of the context
export type SearchRenderProps =
  Omit<SearchProps, 'value' | 'onFocus' | 'onBlur'> &
  SearchState &
  SearchActions & {
    displayResult: SearchResultRender
  }

// displayValue() returns the text for the input when a result is selected
export type SearchValueRender<R extends SearchResult = SearchResult> =
  (result: R) => string
// displayResult() returns what is shown for a result in the list, which can
// be text or a React element
export type SearchResultRender<R extends SearchResult = SearchResult> =
  (result: R) => React.ReactNode

export type SearchResultProps = {
  result: SearchResult
  active: boolean
  onClick: React.MouseEventHandler
  onMouseEnter: React.MouseEventHandler
}

// Passed to onSearch(), onLoad() and onUnload() to allow the search to be
// controlled programmatically
export type SearchHandle = Pick<SearchActions, 'clear' | 'reset'>

export type SearchOnSearch<R extends SearchResult = SearchResult> =
  (input: string, search: SearchHandle) => R[] | Promise<R[]>
export type SearchThisCallback = (search: SearchHandle) => void
export type SearchResultCallback<R extends SearchResult = SearchResult> =
  (result: R) => void
export type SearchContentComponent = React.FC
export type SearchInputComponent = React.FC
export type SearchResultsComponent = React.FC
export type SearchResultComponent = React.FC<SearchResultProps>
export type SearchNoResultsComponent = React.FC
export type SearchErrorComponent = React.FC