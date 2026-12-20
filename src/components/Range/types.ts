import { Size } from '@/src/types'
import { CSSProperties } from 'react'
import { SelectProps } from '../Select/types'
import { RenderChildren } from '@abw/react-model'
import { DebugOptions } from '@/src/utils/debug'

export type RangeProps = DebugOptions & {
  children?: React.ReactNode
  style?: CSSProperties

  value?: RangeValue
  min?: number | string
  max?: number | string
  minValue?: number
  maxValue?: number
  minRange?: number
  maxRange?: number
  minNormal?: number
  maxNormal?: number
  step?: RangeStep | string | null
  options?: RangeOption[]
  tickStep?: number | 'any'
  dragTimeout?: number

  disabled?: boolean
  color?: string
  size?: Size | number

  showTicks?: boolean
  showInput?: boolean
  showInputs?: boolean
  showValue?: boolean
  showValues?: boolean
  showScale?: boolean
  showLimits?: boolean

  scaleSize?: string
  inputSize?: string
  inputsSize?: string
  valueSize?: string
  valuesSize?: string

  stepDownIcon?: string
  stepUpIcon?: string

  className?: string
  rangeClass?: string
  draggingClass?: string
  hasScaleClass?: string

  disabledClass?: string
  inputClass?: string
  inputsClass?: string
  inputInputsClass?: string
  inputPrefixClass?: string
  inputSuffixClass?: string
  limitsClass?: string
  minClass?: string
  maxClass?: string
  outputClass?: string
  scaleValueClass?: string
  selectionClass?: string
  sliderClass?: string
  stepClass?: string
  thumbClass?: string
  thumbsClass?: string
  tickClass?: string
  ticksClass?: string
  trackClass?: string
  valuesClass?: string
  valueClass?: string

  alignValue?: RangeAlignInputs
  alignValues?: RangeAlignInputs
  alignMinValue?: RangeAlignInputs
  alignMaxValue?: RangeAlignInputs
  alignInput?: RangeAlignInputs
  alignInputs?: RangeAlignInputs

  quantize?: RangeQuantize
  normalClick?: RangeNormalClick
  displayValue?: RangeDisplayValueFromOptions
  prepareRenderProps?: RangeRenderPropsPrepare
  selectOptions?: SelectProps

  onChange?: RangeOnChange
  onChangeValue?: RangeOnChange

  Debug?: RangeDebugComponent
  Input?: RangeInputComponent
  InputMin?: RangeInputMinComponent
  InputMax?: RangeInputMaxComponent
  Inputs?: RangeInputsComponent
  Layout?: RangeLayoutComponent
  Limits?: RangeLimitsComponent
  Output?: RangeOutputComponent
  Selection?: RangeSelectionComponent
  Slider?: RangeSliderComponent
  ThumbMax?: RangeThumbMaxComponent
  ThumbMin?: RangeThumbMinComponent
  Thumbs?: RangeThumbsComponent
  Ticks?: RangeTicksComponent
  Track?: RangeTrackComponent
  ValueMax?: RangeValueMaxComponent
  ValueMin?: RangeValueMinComponent
  Values?: RangeValuesComponent
}

export type RangeState = {
  dragging?: RangeDragging
  min: number
  max: number
  range: number
  minValue: number
  maxValue: number
  minRange: number
  maxRange: number
  minInput: number
  maxInput: number
  minNormal: number
  maxNormal: number
  minPercent: number
  maxPercent: number
  options?: RangeOption[]
  step: RangeStep
  steps: number | null
  tickStep: RangeStep,
  tickSteps: number | null
  displayValue: RangeDisplayValueFromOptions
}

export type RangeActions = {
  setValues: (min: number, max: number) => void
  setMinValue: (min: number) => void
  setMaxValue: (max: number) => void
  setMinInput: (min: number) => void
  setMaxInput: (max: number) => void
  stepMinUp: () => void
  stepMaxUp: () => void
  stepMinDown: () => void
  stepMaxDown: () => void
  onClick: React.MouseEventHandler
  onDragMin: React.PointerEventHandler
  onDragMax: React.PointerEventHandler
  onKeyDownMin: React.KeyboardEventHandler
  onKeyDownMax: React.KeyboardEventHandler
  thumbsRef: (ref: HTMLElement | null) => void
  trackRef:  (ref: HTMLElement | null) => void
  // These aren't actions but are also provided by the context
  normalToValue: (normal: number) => number
  rangeProps?: {
    className: string
    style: CSSProperties
  }
}

// The RangeMin and RangeMax subclasses additionally set these
export type RangeSubclassRenderProps = RangeRenderProps & {
  normal?: RangeRenderProps['maxNormal']
  input?: RangeRenderProps['maxInput']
  percent?: RangeRenderProps['maxPercent']
  setValue?: RangeRenderProps['setMaxValue']
  setInput?: RangeRenderProps['setMaxInput']
  stepUp?: RangeRenderProps['stepMaxUp']
  stepDown?: RangeRenderProps['stepMaxDown']
  onDrag?: RangeRenderProps['onDragMax']
  onKeyDown?: RangeRenderProps['onKeyDownMax']
}

export type RangeRenderProps = RangeProps & RangeState & RangeActions
export type RangeRenderPropsPrepare = (props: RangeSubclassRenderProps) => RangeRenderProps
export type RangeValue = number | [number, number] | { min: number, max: number }

export type RangeOption = string | number

export type RangeDisplayValueFromOptions = (
  value: number,
  options?: Array<string | number>
) => string | number

export type RangeStep = number | 'any'

export type RangeQuantize = (value: number) => number

export type RangeQuantizer = (
  value: number,
  clampMin?: number,
  clampMax?: number
) => number

export type RangeQuantizerFactory = (
  props: RangeQuantizerFactoryProps
) => RangeQuantizer

export type RangeQuantizerFactoryProps = {
  min: number,
  max: number,
  step: RangeStep,
  quantize?: RangeQuantize
}

export type RangeSetMin = (min: number) => void
export type RangeSetMax = (max: number) => void
export type RangeNormalClick = (
  normal: number,
  minNormal: number,
  maxNormal: number,
  setMin: RangeSetMin,
  setMax: RangeSetMax
) => void

export type RangeNormalToValue = (normal: number) => number
export type RangeValueToNormal = (
  value: number,
  clampMin?: number,
  clampMax?: number
) => number

export type RangeAlignInputs = 'space' | 'center' | 'left' | 'right'
export type RangeAligner = Record<string, string> & {
  space: string
}

export type RangeDragging = {
  control: string
  initialX: number,
  thumbLeft: number,
  thumbMid: number,
  thumbOffset: number,
  thumbsLeft: number
  thumbsWidth: number
  thumbPos: number
  // control
}

export type RangeContentProps = RenderChildren<RangeRenderProps>

export type RangeInputProps = {
  stepUp?: () => void
  stepDown?: () => void
  input: number
  setInput: (input: number) => void
}

export type RangeSelectOption = {
  value: number
  text: string
}

export type RangeOnChange = (
  min: number,
  max: number,
  state: RangeState
) => void

export type RangeMaxOnChange = (
  maxValue: number,
  state: RangeState
) => void

export type RangeMinOnChange = (
  minValue: number,
  state: RangeState
) => void

export type RangeEventListeners = Record<string, EventListener[]>

export type RangeDebugComponent = React.FC
export type RangeInputComponent = React.FC
export type RangeInputMinComponent = React.FC
export type RangeInputMaxComponent = React.FC
export type RangeInputsComponent = React.FC
export type RangeLayoutComponent = React.FC
export type RangeLimitsComponent = React.FC
export type RangeSelectComponent = React.FC
export type RangeSelectionComponent = React.FC
export type RangeSliderComponent = React.FC
export type RangeThumbMaxComponent = React.FC
export type RangeThumbMinComponent = React.FC
export type RangeThumbsComponent = React.FC
export type RangeTicksComponent = React.FC
export type RangeTrackComponent = React.FC
export type RangeOutputComponent = React.FC
export type RangeValueMaxComponent = React.FC
export type RangeValueMinComponent = React.FC
export type RangeValuesComponent = React.FC
