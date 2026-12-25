import { Model } from '@abw/react-model'
import { ARROW_DOWN, ARROW_UP, BLANK, ENTER, ESCAPE } from '@/src/constants'
import { debounce, doNothing, hasValue, sleep } from '@abw/badger-utils'
import { debugFunction, defaultRenderer, errorMessage, scrollParentChild } from '@/src/utils/index'
import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react'
import {
  SearchProps, SearchState, SearchResult, SearchResults,
  SearchRenderProps, SearchHandle, SearchResultRender, SearchValueRender,
} from './types'

const defaultDisplayValue  = defaultRenderer('displayValue') as SearchValueRender
const defaultDisplayResult = defaultRenderer('displayResult') as SearchResultRender

const inactiveState = {
  searching:  false,
  search:     undefined,
  results:    undefined,
  result:     undefined,
  cursor:     undefined,
}

export const SearchContext = Model<SearchProps, SearchRenderProps>(
  props => {
    const config = {
      ...props,
      minLength:     props.minLength     ?? 2,
      debounceTime:  props.debounceTime  ?? 500,
      displayValue:  props.displayValue  ?? defaultDisplayValue,
      displayResult: props.displayResult ?? defaultDisplayResult,
    }
    const {
      value: propsValue,
      initialValue,
      disabled,
      minLength,
      debounceTime,
      displayValue,
      onSearch,
      onSelect = doNothing,
      onClear  = doNothing,
      onReset  = doNothing,
    } = config

    const debug = debugFunction({
      debug:       props.debug,
      debugPrefix: props.debugPrefix ?? 'Search > ',
      debugColor:  props.debugColor  ?? 'MediumVioletRed',
    })

    const inputValue = (value?: SearchResult) =>
      hasValue(value)
        ? (displayValue(value) ?? BLANK)
        : BLANK

    const [state, setState] = useState<SearchState>(
      () => ({
        value: propsValue,
        input: inputValue(propsValue),
        searching: false,
      })
    )
    const update = (changes: Partial<SearchState>) =>
      setState( state => ({ ...state, ...changes }) )

    // The debounced search runs some time after the input changes so it needs
    // to read the latest input rather than the one captured in a closure
    const inputRef = useRef(state.input)
    const setInput = (input: string, changes: Partial<SearchState> = { }) => {
      inputRef.current = input
      update({ ...changes, input })
    }

    // detect when the value property has changed
    const prevValue = useRef(propsValue)
    useEffect(
      () => {
        if (propsValue !== prevValue.current) {
          debug(`value has changed from ${prevValue.current} to ${propsValue}`)
          prevValue.current = propsValue
          setInput(inputValue(propsValue), { value: propsValue })
        }
      },
      // Only the value property should trigger this
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [propsValue]
    )

    const search = async () => {
      const input = inputRef.current ?? BLANK
      if (input.length < minLength) {
        debug(`search() cancelled - input is shorter than ${minLength}`)
        return
      }
      if (! onSearch) {
        debug(`search() cancelled - no onSearch() handler defined`)
        return
      }
      update({ search: input, searching: true, error: null })
      try {
        searchResults(
          await onSearch(input, handle)
        )
      }
      catch (e) {
        update({
          searching: false,
          results: null,
          error: errorMessage(e)
        })
      }
    }

    const searchResults = (results: SearchResults) => {
      debug('searchResults()', results)
      update({ results, searching: false, cursor: 0 })
    }

    // The debounced function is only created once so it calls the latest
    // search() function via a ref
    const searchRef = useRef(search)
    searchRef.current = search
    const [startSearch] = useState(
      () => {
        const runSearch = () => { searchRef.current() }
        return debounceTime
          ? debounce(runSearch, debounceTime)
          : runSearch
      }
    )

    const onFocus = () => {
      debug(`onFocus()`)
      update({ hasFocus: true })
      props.onFocus?.()
    }

    const onBlur = () => {
      debug(`onBlur()`)
      update({ hasFocus: false })
      props.onBlur?.()
      // Hack to hide result shortly after blur.  If we clear the results
      // immediately, or only display the results when the component is focussed
      // then the results disappear before an onClick has time to register.
      sleep(500).then(
        () => update({ results: null, error: null })
      )
    }

    const onChange = (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.target.value
      debug(`input: ${input}`)
      if (input.length >= minLength) {
        debug(`starting search: ${input}`)
        setInput(input)
        startSearch()
      }
      else {
        setInput(input, inactiveState)
      }
    }

    const reset = () => {
      debug('reset()')
      // fall back to the value property if there is no initialValue
      const value = initialValue ?? propsValue
      setInput(
        inputValue(value),
        { value, error: null, ...inactiveState }
      )
      onReset()
    }

    const clear = () => {
      debug('clear()')
      setInput(BLANK, { value: undefined, error: null, ...inactiveState })
      onClear()
    }

    const selectResult = (value: SearchResult) => {
      debug(`selectResult()`, value)
      setInput(inputValue(value), { value, ...inactiveState })
      onSelect(value)
    }

    const setCursor = (cursor: number) => {
      debug(`setCursor(${cursor})`)
      setState(
        state => {
          const { results } = state
          return {
            ...state,
            // handle cases where cursor is less than 0 or greater than the length
            cursor: (results && results.length)
              ? (cursor + results.length) % results.length
              : undefined
          }
        }
      )
    }

    const selectCursor = () => {
      const { cursor, results } = state
      if (results && results.length && hasValue(cursor)) {
        selectResult(results[cursor])
      }
    }

    const onKeyDown = (event: React.KeyboardEvent) => {
      debug(`onKeyDown(${event.key})`)
      if (disabled) {
        return
      }

      const cursor = state.cursor || 0

      switch (event.key) {
        case ARROW_DOWN:
          setCursor(cursor + 1)
          break

        case ARROW_UP:
          setCursor(cursor - 1)
          break

        case ENTER:
          selectCursor()
          break

        case ESCAPE:
          reset()
          break

        default:
          return
      }
      event.preventDefault()
    }

    // These refs must be stable so that the active item is only scrolled into
    // view when it changes, not on every render
    const resultsElement = useRef<HTMLDivElement | null>(null)
    const resultsRef = useCallback(
      (ref: HTMLDivElement | null) => {
        resultsElement.current = ref
      },
      []
    )
    const activeRef = useCallback(
      (ref: HTMLDivElement | null) => {
        if (resultsElement.current && ref) {
          scrollParentChild(resultsElement.current, ref)
        }
      },
      []
    )

    // A stable handle which external code can hold on to, e.g. from onLoad(),
    // that always calls the latest version of each function
    const latest = useRef<SearchHandle>({ clear, reset })
    latest.current = { clear, reset }
    const [handle] = useState<SearchHandle>(
      () => ({
        clear: () => latest.current.clear(),
        reset: () => latest.current.reset(),
      })
    )

    useEffect(
      () => {
        props.onLoad?.(handle)
        return () => props.onUnload?.(handle)
      },
      // Only call these when the component is mounted and unmounted
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    )

    return {
      ...config,
      ...state,
      onFocus,
      onBlur,
      onChange,
      onKeyDown,
      reset,
      clear,
      selectResult,
      setCursor,
      selectCursor,
      resultsRef,
      activeRef,
    }
  }
)

export const {
  Use: useSearch
} = SearchContext

export default SearchContext
