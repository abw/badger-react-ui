import Context      from './Context'
import PagerContent from './Content'
import { Themed }   from '@/src/Theme'
import { PagerComponent } from './types'

const Pager: PagerComponent = ({
  Content=PagerContent,
  ...props
}) =>
  <Context.Provider {...props}>
    <Content/>
  </Context.Provider>

export default Themed(Pager, 'Pager')

