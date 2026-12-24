import { test, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Icon, Icons } from '@/src/index'

test(
  'Icon with title',
  () => {
    render(<Icon name="check" title="Done"/>)
    expect(screen.getByRole('img', { name: 'Done' })).toHaveClass('icon')
  }
)

test(
  'Icon with multiple names and aria-label',
  () => {
    render(<Icon name="square check" aria-label="Done"/>)
    expect(screen.getByRole('img', { name: 'Done' })).toHaveClass('icons')
  }
)

test(
  'Icon with fixedWidth',
  () => {
    const { container } = render(<Icon name="check" fixedWidth/>)
    expect(container.querySelector('svg')).toHaveClass('fixed-width')
  }
)

test(
  'Icon with fallback',
  () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(<Icon name="no-such-icon" fallback="circle"/>)
    expect(container.querySelector('circle')).toBeInTheDocument()
    expect(error).toHaveBeenCalledWith(expect.stringContaining('no-such-icon'))
    expect(
      () => render(<Icon name="no-such-icon" fallback={false}/>)
    ).toThrow('no-such-icon')
    error.mockRestore()
  }
)

test(
  'Icon onClick is passed a React event',
  () => {
    const onClick = vi.fn()
    const { container } = render(
      <Icon
        name="check"
        onClick={e => onClick(e.currentTarget.tagName, e.nativeEvent.type)}
      />
    )
    fireEvent.click(container.querySelector('svg')!)
    expect(onClick).toHaveBeenCalledWith('svg', 'click')
  }
)

test(
  'Icons does not accept a title',
  () => {
    // @ts-expect-error: only supported by Icon
    render(<Icons names="square check" title="Done"/>)
  }
)
