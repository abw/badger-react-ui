import { test, expect, vi } from 'vitest'
import { render, act, fireEvent } from '@testing-library/react'
import { Range, RangeMin, RangeMax, RangeSlider, useRange } from '@/src/index'
import { sleep } from '@abw/badger-utils'
import { RangeSubclassRenderProps } from '@/src/index'

const find = (container: HTMLElement, selector: string) =>
  container.querySelector(selector) as HTMLElement

const percents = (container: HTMLElement) => {
  const style = find(container, 'div.range').style
  return [
    style.getPropertyValue('--min-percent'),
    style.getPropertyValue('--max-percent')
  ]
}

// jsdom doesn't pass clientX through PointerEvent so use MouseEvent instead
const pointer = (target: Element | Window, type: string, clientX=0) =>
  fireEvent(target, new MouseEvent(type, { clientX, bubbles: true, cancelable: true }))

const mockWidth = (element: HTMLElement, left: number, width: number) =>
  element.getBoundingClientRect = () => ({ left, width }) as DOMRect

test('should step a thumb with the keyboard and fire callbacks', () => {
  const onChange = vi.fn()
  const onChangeValue = vi.fn()
  const { container } = render(
    <Range minValue={20} maxValue={80} step={10} onChange={onChange} onChangeValue={onChangeValue}/>
  )
  fireEvent.keyDown(find(container, '.range-thumb.min'), { key: 'ArrowRight' })
  fireEvent.keyDown(find(container, '.range-thumb.max'), { key: 'ArrowLeft' })
  expect(percents(container)).toEqual(['30%', '70%'])
  expect(onChange).toHaveBeenLastCalledWith(30, 70, expect.objectContaining({ minValue: 30, maxValue: 70 }))
  expect(onChangeValue).toHaveBeenCalledTimes(2)
})

test('should not fire onChangeValue when the value is unchanged', () => {
  const onChange = vi.fn()
  const onChangeValue = vi.fn()
  const { container } = render(
    <Range minValue={0} maxValue={80} step={10} onChange={onChange} onChangeValue={onChangeValue}/>
  )
  const thumb = find(container, '.range-thumb.min')
  fireEvent.keyDown(thumb, { key: 'ArrowLeft' })
  fireEvent.keyDown(thumb, { key: 'ArrowLeft' })
  expect(onChange).toHaveBeenCalledTimes(2)
  expect(onChangeValue).toHaveBeenCalledTimes(1)
})

test('should move the nearest thumb when the track is clicked', () => {
  const { container } = render(<Range minValue={20} maxValue={80}/>)
  const track = find(container, '.range-track')
  mockWidth(track, 0, 200)
  fireEvent.click(track, { clientX: 180 })
  expect(percents(container)).toEqual(['20%', '90%'])
})

test('should drag a thumb', async () => {
  const onChange = vi.fn()
  const { container } = render(
    <Range minValue={20} maxValue={80} dragTimeout={10} onChange={onChange}/>
  )
  const thumb = find(container, '.range-thumb.max')
  mockWidth(thumb, 155, 10)
  mockWidth(find(container, '.range-thumbs'), 0, 200)
  pointer(thumb, 'pointerdown', 160)
  expect(find(container, 'div.range')).toHaveClass('range-dragging')
  pointer(window, 'pointermove', 180)
  pointer(window, 'pointermove', 190)
  pointer(window, 'pointerup')
  await act( () => sleep(30) )
  expect(percents(container)).toEqual(['20%', '95%'])
  expect(find(container, 'div.range')).not.toHaveClass('range-dragging')
  pointer(window, 'pointermove', 100)
  expect(percents(container)).toEqual(['20%', '95%'])
  expect(onChange).toHaveBeenCalledTimes(2)
})

test('should update when the value changes', () => {
  const { container, rerender } = render(<Range value={[10, 20]}/>)
  rerender(<Range value={[30, 40]}/>)
  expect(percents(container)).toEqual(['30%', '40%'])
})

test('should allow the values to be set via useRange', () => {
  const onChangeValue = vi.fn()
  const Set = () => {
    const { setValues } = useRange()
    return <button onClick={() => setValues(30, 40)}>Set</button>
  }
  const { container } = render(
    <Range minValue={20} maxValue={80} onChangeValue={onChangeValue}>
      <RangeSlider/>
      <Set/>
    </Range>
  )
  act( () => find(container, 'button').click() )
  expect(percents(container)).toEqual(['30%', '40%'])
  expect(onChangeValue).toHaveBeenCalledTimes(1)
})

test('should report a single value from RangeMin and RangeMax', () => {
  const onMin = vi.fn()
  const onMax = vi.fn()
  const min = render(<RangeMin value={50} onChange={onMin}/>)
  const max = render(<RangeMax value={50} onChange={onMax}/>)
  fireEvent.keyDown(find(min.container, '.range-thumb'), { key: 'ArrowRight' })
  fireEvent.keyDown(find(max.container, '.range-thumb'), { key: 'ArrowRight' })
  expect(onMin).toHaveBeenLastCalledWith(51, expect.anything())
  expect(onMax).toHaveBeenLastCalledWith(51, expect.anything())
})

test('should respond to changes in display properties', () => {
  const { container, rerender } = render(<Range/>)
  rerender(<Range showInputs/>)
  expect(container.querySelectorAll('.range-input').length).toBe(2)
})


test.each([
  [[0, 25], [75, 100], ['75%', '100%']],
  [[75, 100], [0, 25], ['0%', '25%']],
])('should set values from %j to %j', (from, to, expected) => {
  const Set = () => {
    const { setValues } = useRange()
    return <button onClick={() => setValues(to[0], to[1])}>Set</button>
  }
  const { container } = render(
    <Range value={from as [number, number]}><RangeSlider/><Set/></Range>
  )
  act( () => find(container, 'button').click() )
  expect(percents(container)).toEqual(expected)
})

test('should respect minRange and maxRange in setValues', () => {
  const Set = () => {
    const { setValues } = useRange()
    return <button onClick={() => setValues(100, 100)}>Set</button>
  }
  const { container } = render(
    <Range value={[0, 20]} minRange={10} maxRange={30}><RangeSlider/><Set/></Range>
  )
  act( () => find(container, 'button').click() )
  expect(percents(container)).toEqual(['90%', '100%'])
})

test('should give RangeMin consumers the minimum value and setters', () => {
  const Custom = () => {
    const { value, setValue } = useRange() as RangeSubclassRenderProps
    return <button onClick={() => setValue!(30)}>{String(value)}</button>
  }
  const onChange = vi.fn()
  const { container } = render(
    <RangeMin value={50} onChange={onChange}><Custom/></RangeMin>
  )
  const button = find(container, 'button')
  expect(button).toHaveTextContent('50')
  act( () => button.click() )
  expect(button).toHaveTextContent('30')
  expect(onChange).toHaveBeenLastCalledWith(30, expect.anything())
})
