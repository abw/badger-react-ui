import { Model } from '@abw/react-model'
import { useCallback, useEffect, useRef, useState } from 'react'
import { anyPropsChanged, classes, debugFunction, extractStyleProps } from '@/src/utils/index'
import { doNothing, identity, splitList, sleep, hasValue } from '@abw/badger-utils'
import { clamp, multiply, divide } from '@abw/badger-maths'
import { ANY, ARROW_UP, ARROW_DOWN, ARROW_LEFT, ARROW_RIGHT } from '@/src/constants'
import { displayValueFromOptions, initRange, rangeNormalClick } from './Utils'
import { RANGE_DRAGGING_CLASS, RANGE_HAS_SCALE_CLASS } from './Constants.js'
import {
  RangeDragging, RangeEventListeners, RangeOnChange, RangeProps, RangeQuantizer,
  RangeRenderProps, RangeRenderPropsPrepare, RangeState
} from './types'

const WATCH_PROPS = splitList(
  'min max value options minValue maxValue minRange maxRange step tickStep quantize'
)

export const defaultRangeProps = {
  onChange: doNothing as RangeOnChange,
  onChangeValue: doNothing as RangeOnChange,
  normalClick: rangeNormalClick,
  prepareRenderProps: identity as RangeRenderPropsPrepare,
  displayValue: displayValueFromOptions,
  minNormal: 0,
  maxNormal: 1,
  dragTimeout: 300,
  color: 'brand',
  rangeClass: 'range',
  draggingClass: RANGE_DRAGGING_CLASS,
  hasScaleClass: RANGE_HAS_SCALE_CLASS
}

// Collect the properties and defaults into a single configuration object.
// Explicitly undefined properties don't override the defaults.
const rangeConfig = (props: RangeProps) => ({
  ...defaultRangeProps,
  ...Object.fromEntries(
    Object.entries(props).filter(
      ([, value]) => value !== undefined
    )
  )
}) as RangeProps & typeof defaultRangeProps

// Initialise the state and the functions for converting values
const initModel = (props: RangeProps) => {
  const { normalToValue, valueToNormal, quantize, ...state } = initRange(props)
  return {
    helpers: {
      normalToValue,
      valueToNormal,
      quantize: quantize as RangeQuantizer
    },
    state:   state as RangeState
  }
}

export const RangeContext = Model<RangeProps, RangeRenderProps>(
  props => {
    const config = rangeConfig(props)

    const debug = debugFunction({
      debug:       props.debug,
      debugPrefix: props.debugPrefix ?? 'Range > ',
      debugColor:  props.debugColor  ?? 'rebeccapurple',
    })

    const [initial] = useState(() => initModel(config))

    // Event handlers, e.g. when dragging a thumb, need to read and update the
    // state immediately, so we keep it in a ref and copy it to a state
    // variable to trigger a re-render when it changes
    const stateRef = useRef(initial.state)
    const [state, setState] = useState(initial.state)
    const update = (changes: Partial<RangeState>) => {
      stateRef.current = { ...stateRef.current, ...changes }
      setState(stateRef.current)
    }

    // Likewise for the latest configuration and helper functions
    const configRef = useRef(config)
    configRef.current = config
    const helpersRef = useRef(initial.helpers)

    // Reinitialise when any of the properties that affect the state change
    const prevProps = useRef(props)
    useEffect(
      () => {
        const changed = anyPropsChanged(WATCH_PROPS, props, prevProps.current)
        prevProps.current = props
        if (changed) {
          debug(`props have changed`)
          const { helpers, state } = initModel(configRef.current)
          helpersRef.current = helpers
          update(state)
        }
      }
    )

    //-------------------------------------------------------------------------
    // Setting values
    //-------------------------------------------------------------------------
    const lastChange = useRef<[number, number]>(undefined)

    const changed = () => {
      const state = stateRef.current
      const { minValue, maxValue } = state
      const { onChange, onChangeValue } = configRef.current
      onChange(minValue, maxValue, state)
      const [ lastChangeMin, lastChangeMax ] = (lastChange.current || [ ])
      if (minValue !== lastChangeMin || maxValue !== lastChangeMax) {
        debug(`min and/or max value have changed, firing onChangeValue`)
        onChangeValue(minValue, maxValue, state)
        lastChange.current = [ minValue, maxValue ]
      }
    }

    const minValueLimits = (): [number, number] => {
      const { maxValue, min, max, minRange, maxRange } = stateRef.current
      return [
        clamp(maxValue - maxRange, min, max),
        clamp(maxValue - minRange, min, max)
      ]
    }

    const maxValueLimits = (): [number, number] => {
      const { minValue, min, max, minRange, maxRange } = stateRef.current
      return [
        clamp(minValue + minRange, min, max),
        clamp(minValue + maxRange, min, max)
      ]
    }

    const updateMinValue = (value: number, limits = minValueLimits()) => {
      const { quantize, valueToNormal } = helpersRef.current
      const minValue = quantize(value, ...limits)
      const minNormal = valueToNormal(minValue)
      update({ minNormal, minValue, minPercent: multiply(minNormal, 100) })
    }

    const updateMaxValue = (value: number) => {
      const { quantize, valueToNormal } = helpersRef.current
      const maxValue = quantize(value, ...maxValueLimits())
      const maxNormal = valueToNormal(maxValue)
      update({ maxNormal, maxValue, maxPercent: multiply(maxNormal, 100) })
    }

    const setMinValue = (value: number) => {
      updateMinValue(value)
      changed()
    }

    const setMaxValue = (value: number) => {
      updateMaxValue(value)
      changed()
    }

    const setValues = (newMin: number, newMax: number) => {
      // Both values are changing so the new minimum mustn't be limited by the
      // old maximum.  It only has to leave room for minRange above it.
      const { min, max, minRange } = stateRef.current
      updateMinValue(newMin, [min, clamp(max - minRange, min, max)])
      updateMaxValue(newMax)
      changed()
    }

    const setMinInput = (minInput: number) => {
      update({ minInput })
      setMinValue(minInput)
    }

    const setMaxInput = (maxInput: number) => {
      update({ maxInput })
      setMaxValue(maxInput)
    }

    const setNormalisedMinValue = (normal: number) => {
      const { normalToValue, valueToNormal } = helpersRef.current
      const minValue = clamp(normalToValue(normal), ...minValueLimits())
      const minNormal = valueToNormal(minValue)
      const minPercent = parseFloat(multiply(100, minNormal).toFixed(2))        // FIXME
      update({ minNormal, minValue, minPercent, minInput: minValue })
      changed()
    }

    const setNormalisedMaxValue = (normal: number) => {
      const { normalToValue, valueToNormal } = helpersRef.current
      const maxValue = clamp(normalToValue(normal), ...maxValueLimits())
      const maxNormal = valueToNormal(maxValue)
      const maxPercent = parseFloat(multiply(100, maxNormal).toFixed(2))        // FIXME
      update({ maxNormal, maxValue, maxPercent, maxInput: maxValue })
      changed()
    }

    //-------------------------------------------------------------------------
    // Stepping and keyboard control
    //-------------------------------------------------------------------------
    const stepSize = () => {
      const { step } = stateRef.current
      return step === ANY
        ? 1
        : step
    }

    const stepMinUp   = () => setMinInput(stateRef.current.minValue + stepSize())
    const stepMaxUp   = () => setMaxInput(stateRef.current.maxValue + stepSize())
    const stepMinDown = () => setMinInput(stateRef.current.minValue - stepSize())
    const stepMaxDown = () => setMaxInput(stateRef.current.maxValue - stepSize())

    const onKeyDown = (event: React.KeyboardEvent, down: () => void, up: () => void) => {
      debug(`onKeyDown(${event.key})`)

      switch (event.key) {
        case ARROW_LEFT:
        case ARROW_DOWN:
          down()
          break

        case ARROW_RIGHT:
        case ARROW_UP:
          up()
          break

        default:
          debug(`ignored key ${event.key}`)
          return
      }
      event.preventDefault()
    }

    const onKeyDownMin = (event: React.KeyboardEvent) =>
      onKeyDown(event, stepMinDown, stepMinUp)

    const onKeyDownMax = (event: React.KeyboardEvent) =>
      onKeyDown(event, stepMaxDown, stepMaxUp)

    //-------------------------------------------------------------------------
    // Dragging and clicking
    //-------------------------------------------------------------------------
    const thumbsElement = useRef<HTMLElement | null>(null)
    const trackElement = useRef<HTMLElement | null>(null)
    const thumbsRef = useCallback(
      (ref: HTMLElement | null) => {
        thumbsElement.current = ref
      },
      []
    )
    const trackRef = useCallback(
      (ref: HTMLElement | null) => {
        trackElement.current = ref
      },
      []
    )

    const windowEventListeners = useRef<RangeEventListeners>({ })

    const addWindowEventListener = (event: string, listener: EventListener) => {
      const eventListeners = windowEventListeners.current[event] ||= [ ]
      window.addEventListener(event, listener)
      eventListeners.push(listener)
    }

    const removeWindowEventListener = (event: string, listener: EventListener) => {
      const eventListeners = windowEventListeners.current[event] ||= [ ]
      window.removeEventListener(event, listener)
      const index = eventListeners.indexOf(listener)
      if (index >= 0) {
        debug(`removing existing ${event} window listener`)
        eventListeners.splice(index, 1)
      }
      else {
        debug(`could not find cached ${event} listener to remove`)
      }
    }

    // Remove any remaining window event listeners when unmounted
    useEffect(
      () => () => {
        Object.entries(windowEventListeners.current).forEach(
          ([event, listeners]) => listeners.forEach(
            listener => window.removeEventListener(event, listener)
          )
        )
        windowEventListeners.current = { }
      },
      []
    )

    const onDrag = (e: React.PointerEvent, control: string, set: (value: number) => void) => {
      const thumb = e.target as HTMLElement
      if (! thumb) {
        return
      }
      if (! thumbsElement.current) {
        console.error('No thumbsRef.  Did you forget to set it in Thumbs?')
        return
      }
      const { clientX } = e
      const { left: thumbLeft, width: thumbWidth } = thumb.getBoundingClientRect()
      const thumbMid = thumbLeft + (thumbWidth / 2)
      const thumbOffset = thumbLeft - clientX
      const { left: thumbsLeft, width: thumbsWidth } = thumbsElement.current.getBoundingClientRect()
      const dragging: RangeDragging = {
        initialX: clientX,
        thumbLeft,
        thumbMid,
        thumbOffset,
        control,
        thumbsLeft,
        thumbsWidth,
        thumbPos: (thumbMid - thumbsLeft) * 100 / thumbsWidth
      }

      debug('drag start: ', dragging)
      update({ dragging })

      const mouseMove = (e: MouseEvent) => {
        e.preventDefault()
        const offset = e.clientX - dragging.initialX
        const newX = clamp(dragging.thumbMid + offset - dragging.thumbsLeft, 0, dragging.thumbsWidth)
        debug(`drag`)
        set(
          divide(newX, dragging.thumbsWidth)
        )
      }
      const removePointerUp = (e: MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        debug(`drag end`)
        removeWindowEventListener('pointermove', mouseMove as EventListener)
        removeWindowEventListener('pointerup', removePointerUp as EventListener)
        sleep(configRef.current.dragTimeout).then(
          () => update({ dragging: undefined })
        )
      }
      addWindowEventListener(
        'pointermove',
        mouseMove as EventListener
      )
      addWindowEventListener(
        'pointerup',
        removePointerUp as EventListener
      )
    }

    const onDragMin = (e: React.PointerEvent) =>
      onDrag(e, 'min', setNormalisedMinValue)

    const onDragMax = (e: React.PointerEvent) =>
      onDrag(e, 'max', setNormalisedMaxValue)

    const onClick = (e: React.MouseEvent) => {
      const track = trackElement.current
      if (! track) {
        console.error('No trackRef.  Did you forget to set it in Track?')
        return
      }
      if (stateRef.current.dragging) {
        debug('Just finished dragging... ignoring click')
        return
      }
      const { clientX: clickX } = e
      const { left: trackLeft, width: trackWidth } = track.getBoundingClientRect()
      const normal = (clickX - trackLeft) / trackWidth
      const { minNormal, maxNormal } = stateRef.current
      debug(`click at ${clickX} from ${trackLeft} with width ${trackWidth}: ${normal}`)

      // Delegate to custom function which can be switch using the normalClick
      // property so that RangeMin and RangeMax can change the behaviour.  It's
      // a bit of a hack but easier than subclasses the whole context.
      configRef.current.normalClick(
        normal, minNormal, maxNormal,
        setNormalisedMinValue,
        setNormalisedMaxValue,
      )
    }

    //-------------------------------------------------------------------------
    // Properties shared with consumers
    //-------------------------------------------------------------------------
    const context = {
      ...config,
      ...state,
      setValues,
      setMinValue,
      setMaxValue,
      setMinInput,
      setMaxInput,
      stepMinUp,
      stepMaxUp,
      stepMinDown,
      stepMaxDown,
      onClick,
      onDragMin,
      onDragMax,
      onKeyDownMin,
      onKeyDownMax,
      thumbsRef,
      trackRef,
    } as RangeRenderProps

    const {
      minNormal, maxNormal, minPercent, maxPercent,
      className, rangeClass,
      showScale, dragging, color, size,
      draggingClass = RANGE_DRAGGING_CLASS,
      hasScaleClass = RANGE_HAS_SCALE_CLASS,
    } = context
    context.quantize = helpersRef.current.quantize
    context.normalToValue = helpersRef.current.normalToValue
    context.rangeProps = {
      className: classes(
        rangeClass,
        className,
        color,
        hasValue(size) ? String(size) : null,
        {
          [hasScaleClass]: showScale,
          [draggingClass]: dragging,
        },
      ),
      style: extractStyleProps(
        { },
        props,
        {
          '--min-position': minNormal,
          '--max-position': maxNormal,
          '--min-percent': `${minPercent}%`,
          '--max-percent': `${maxPercent}%`,
        }
      )
    }
    return config.prepareRenderProps(context)
  }
)

export const {
  Provider: RangeProvider,
  Consumer: RangeConsumer,
  Children: RangeChildren,
  Use:      useRange
} = RangeContext

export default RangeContext
