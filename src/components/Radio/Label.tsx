import { classes } from '@/src/utils/classes'
import { RadioLabelComponent } from './types'

const RadioLabel: RadioLabelComponent = ({
  className,
  disabled,
  children,
}) =>
  <label
    className={classes(className, { disabled })}
  >
    {children}
  </label>

export default RadioLabel

