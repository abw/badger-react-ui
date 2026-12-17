/* eslint-disable @typescript-eslint/no-unused-vars */
import { RangeNormalClick, RangeRenderPropsPrepare } from '../Range/types'

export const rangeMinNormalClick: RangeNormalClick = (
  normal,
  _minNormal,
  _maxNormal,
  setMin,
  _setMax
) =>
  setMin(normal)

export const rangeMinPrepareRenderProps: RangeRenderPropsPrepare = props => {
  props.value     = props.minValue
  props.input     = props.minInput
  props.normal    = props.minNormal
  props.percent   = props.minPercent
  props.setValue  = props.setMinValue
  props.setInput  = props.setMinInput
  props.stepUp    = props.stepMinUp
  props.stepDown  = props.stepMinDown
  props.onDrag    = props.onDragMin
  props.onKeyDown = props.onKeyDownMin
  return props
}