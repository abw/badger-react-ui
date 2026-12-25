# Notes for Typescript Migration

The `ts` branch, merged into `master` for version 2.0.0, is a port from Javascript to Typescript with a cleanup
along the way.

This will form a new major release and some differences between versions
is acceptable.

Wherever possible, we should replace `@abw/react-context` with `@abw/react-model`.
The latter is better suited to Typescript.
UPDATE: this is done and `@abw/react-context` is no longer a dependency.

## General Issues

Should we export all the sub-components, e.g. BadgePrefix, BadgeSuffix?
(I think not)

Should we theme all sub-components, e.g. CheckboxInput, CheckboxLabel
(I think not)

UPDATE: unknown properties (e.g. `<Button notAllowed="NOPE"/>`) are now
rejected by themed components.  The exceptions were `Icon`, `Icons` and the
`Div`/`Flex`/`Grid` elements (see the audit below).

There seems to be a fundamental problem when trying to pass a component
with non-optional children to `Themed()`:

    Property 'children' is missing in type 'Record<string, unknown>'

Hmmm... maybe it's a problem with any non-optional properties.  Time to
revisit react-one-louder.
UPDATE: so it's seems it's an inherent issue when using an interface.
Sub-optimal fix is to use a type instead.

UPDATE: `Themed()` now preserves the type of the component (see the audit).

## Types audit (2026-12-20)

Checked every component's `types.ts` with probe components.  JavaScript users
must be unaffected: all changes are to types only, never to runtime behaviour.

    [X] 1. Deleted `src/OLD-index.d.ts` (lint now passes), `MaybeNumber` and
           commented-out blocks in types files
    [X] 2. `StyleProps` and `SizeColorProps` no longer have an index signature,
           so `Icon` and `Icons` reject unknown props.  `Div`, `Flex` and
           `Grid` keep arbitrary props on purpose (`ClassFlagProps`): any extra
           prop is a CSS class flag, e.g. `<Div flex center>`.
           `IconsProps` no longer requires `name`
    [X] 3. `Table` is generic over its row type (inferred from `rows`)
    [X] 4. `Select`, `MultiSelect` and `DropdownMenu` are generic over the
           option type, `Radio` over the value type.  `Select`'s `value` also
           accepts the value of an option, as it always did at runtime.
           `Toggle` was left alone: its values are already restricted to
           `string | number | boolean`
           `DropdownMenu`'s `displayOption` also takes the option type, as do
           `Select`'s `displayOption` and `displayValue`
    [X] 5. `Themed()` (in `src/Theme.tsx`) now returns the same type as the
           component it is given, so generics and props survive and the
           `as typeof X` casts are gone.  `Themed<Props>(...)` still works.
           Because `ref` used to be accepted (as `unknown`) on everything, it
           is now declared on `Button`, `Badge` and `Table`, the components
           that pass it on to a DOM element
    [X] 6. Replaceable components that are given props are typed with them
           (`SelectItemSlotProps`, `PagerPageProps`, `SearchResultProps`,
           `MultiSelectOptionProps`, ...).  Those that are given none (e.g.
           `SelectMenuComponent`) stay `React.FC`: they read their data with
           the component's hook (`useSelect()`, `usePager()`, ...)
    [X] 7. `Confirm` `confirm`/`cancel` declared once.  `headicon` and
           `autocomplete` are kept as documented aliases, marked
           `@deprecated`.  `size` is `Size`, which suggests the standard sizes
           but accepts any string.  `color` is still `string`
    [X] 8. `DataTableColumn` keeps its index signature (extra column
           properties are available to display functions and filters, and a
           test relies on it) but now declares `visible`, `sort` and
           `selectOptions`, which were used but untyped.  `Sortable` also
           keeps its index signature: extra props are passed on to the items
    [X] 9. No `interface` declarations left.  `*Type` component types renamed
           to `*Component` (breaking for TypeScript users).  `@ts-expect-error`
           down from 18 to 1 (the deliberate `switch` fall-through in
           `Select/Context.ts`).  `TableV1` has a `.d.ts`
    [X] 10. Type tests in `test/types/`.  They use `@ts-expect-error`, so
           `pnpm typecheck` checks them (an unused one is an error)

## Components

    [X] Accordion
    [X] Alert
        Removed Alert.Info, Alert.Success, etc.
    [X] Badge
    [X] Button
    [X] Buttons
    [X] Checkbox
        Consider changing `ref` to be `labelRef` (alongside `inputRef`)
    [X] Confirm
    [X] DataTable
    [X] DataTables
    [X] Details
    [X] Dropdown
    [X] DropdownMenu
    [ ] Form
    [X] Icon
    [X] Modal
    [X] MultiSelect
    [X] Overlay
    [X] Pager
    [X] Radio
    [X] Range
    [X] RangeMax
    [X] RangeMin
    [X] Search
    [X] Select
    [X] Sortable
    [X] Spinner
    [X] Table
    [X] Tabset
    [X] Tiles
    [X] Toggle

## Notes

### Icon

`WithIcons` props - can the icons be react components and props objects
as well as strings?

## Context Cleanup

    [X] Convert DropdownMenu context to functional component and useTrigger / useCursor
    [X] Convert Select context to functional component
    [X] Convert Pager context to use react-model
    [X] Convert Visible context to use react-model
    [X] Delete the unused Dropdown and Menu contexts
    [X] Convert Range context to functional component
        Changes to any property are now reflected (previously only the value,
        limits and step were).  `setValues()` calls `onChange` once.
        Removed the `RangeConstructorProps` type.
    [X] Convert Search context to functional component
        Breaking: `onSearch`, `onLoad` and `onUnload` are passed a handle with
        only `clear()` and `reset()`, not the context object.
        Removed the `SearchConstructorProps` type.

## Select Context

    [ ] onFocus, onBlur, onOpen, onClose, etc.  Handlers could be passed in.
    [X] menuRef, activeRef and scrolling
    [ ] closeable should account for searchFocus
    [X] Re-opening select should not reset existing cursor or current value
        (displayed in input) but it SHOULD clear selected item that otherwise
        would be highlighted in the menu
    [X] Search
    [X] Close should clear search input and reset options, e.g. if previously
        limited by a search
    [ ] Handle change of options (including search)
    [ ] onUpdate vs onSelect
    [X] Initial value state
    [X] Pressing space defaults to being search input, but can we make it
        select if there's no search input... we only need spaces between words.

## Sortable

Overlay used to take `item` but confusingly that's the index of the item,
not the data item itself.  Changed that to `index` and made `item` the
actual item

## Multiselect

    [X] sortable option isn't working (yes it is - you have to drag handle)

## Table

TableV1 compatibility.

* rows => body
* headings?: TableRow
* footings?: TableRow
