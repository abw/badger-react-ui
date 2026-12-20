import { stylePropsClasses } from '@/src/utils/classes'
import { Themed } from '@/src/Theme'
import { FlexComponent } from './types'

export const Flex: FlexComponent = ({
  children,
  ...props
}) =>
  <div className={stylePropsClasses(props, 'flex')}>
    {children}
  </div>

export default Themed(Flex, 'Flex')