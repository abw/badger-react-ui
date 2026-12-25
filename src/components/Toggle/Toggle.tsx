import { Themed } from '@/src/Theme'
import { Buttons, classes } from '@/src/index'
import { doNothing } from '@abw/badger-utils'
import { defaultToggleOptions, selectedToggleIndex } from './Utils'
import { ToggleComponent } from './types'
import { ButtonsProps } from '@/components/Buttons/types'

const Toggle: ToggleComponent = ({
  selected=0,
  findSelectedIndex=selectedToggleIndex,
  onSelect=doNothing,
  options=defaultToggleOptions,
  activeProps={ },
  inactiveProps={ className: 'outline' },
  buttonsClass='buttons',
  size,
  className,
  ...props
} = { }) => {
  const selectedIndex = findSelectedIndex(options, selected)
  const buttons = options.map(
    (option, n: number) => {
      const isSelected = n === selectedIndex
      return {
        ...option,
        ...( isSelected ? activeProps : inactiveProps ),
        className: classes(
          option.className,
          isSelected ? activeProps.className : inactiveProps.className
        ),
        onClick: () => onSelect(option, n)
      }
    }
  )
  return (
    <Buttons
      // a toggle value can be a boolean, which a button value can't be
      buttons={buttons as ButtonsProps['buttons']}
      className={classes(size, className, buttonsClass)}
      {...props}
    />
  )
}

export default Themed(Toggle, 'Toggle')