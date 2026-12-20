import Context       from './Context'
import SearchContent from './Content'
import { Themed }    from '@/src/Theme'
import { SearchProps, SearchResult } from './types'

function Search<R extends SearchResult = SearchResult>({
  Content=SearchContent,
  ...props
}: SearchProps<R>) {
  return (
    <Context.Provider {...props as SearchProps}>
      <Content/>
    </Context.Provider>
  )
}

export default Themed(Search, 'Search')