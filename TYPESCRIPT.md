# Notes for Typescript Migration

The `ts` branch is a port from Javascript to Typescript with a cleanup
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

Component like Button seem to be able to accept any properties.

    <Button notAllowed="NOPE"/>

This just ends up being passed to the `<button>` element and raising a
warning.

There seems to be a fundamental problem when trying to pass a component
with non-optional children to `Themed()`:

    Property 'children' is missing in type 'Record<string, unknown>'

Hmmm... maybe it's a problem with any non-optional properties.  Time to
revisit react-one-louder.
UPDATE: so it's seems it's an inherent issue when using an interface.
Sub-optimal fix is to use a type instead.

Actually, there seems to be a larger problem with Themed(), e.g. Table
which loses all type checking when a themed component.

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
