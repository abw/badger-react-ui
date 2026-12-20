import { stylePropsClasses } from '@/src/utils/classes'
import { Themed } from '@/src/Theme'
import { DivComponent } from './types'

export const Div: DivComponent = ({
  style,
  content,
  children,
  ...props
}) =>
  <div className={stylePropsClasses(props)} style={style}>
    {content||children}
  </div>

export default Themed(Div, 'Div')