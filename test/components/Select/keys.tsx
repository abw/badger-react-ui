import userEvent from '@testing-library/user-event'
import { test, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { Select } from '@/src/index'
import { fail } from '@abw/badger-utils'

// The headings are at positions 0 and 2 in the menu, and 2 is also the value
// of one of the options
const options = [
  { heading: 'Candidates' },
  { value: 7, text: 'Craig Washington' },
  { heading: 'Me' },
  { value: 2, text: 'Andy Wardley' },
]

test(
  'should not confuse a heading with an option whose value is its position',
  async () => {
    const error = vi.spyOn(console, 'error')
    const user = userEvent.setup()
    const { container } = render(
      <Select options={options} search/>
    )
    const select = container.querySelector('div.select') || fail('no select')
    const inputs = select.querySelector('div.inputs') || fail('no inputs')
    await user.click(inputs)

    const search = select.querySelector('div.search input') || fail('no search')
    await user.click(search)
    await user.keyboard('cra')

    const items = Array.from(select.querySelectorAll('div.item'))
    expect(items.map( item => item.textContent )).toEqual(['Craig Washington'])
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  }
)
