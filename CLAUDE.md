# CLAUDE.md

React UI component library (`@abw/badger-react-ui`) styled with Badger CSS.
See README.md for usage, TYPESCRIPT.md for the port, TODO.md for open ideas.

## Current work

The `ts` branch ports the library from JavaScript to TypeScript, with cleanup.
It will be a new major release, so some breaking differences are acceptable.

- Contexts use `@abw/react-model`. The move from `@abw/react-context` is
  complete and that dependency has been removed.
- TYPESCRIPT.md holds the component checklist and open questions. Update it as
  work is completed. Its types audit (2026-12-20) is complete: generics,
  `Themed()`, slot types, `Size`, and the `*Type` to `*Component` rename.
- 1.9.9-alpha-19 (badger-form 2.0.0-alpha-2, badger-icon ^1.0.4, the types audit
  and the website TypeScript sections) was published as `alpha` on 2026-12-20.
  `pnpm lint` passes. Still to do before v2: look at the docs pages in a
  browser (Search, Range, Pager, and the new TypeScript sections), and write
  release notes covering the breaking type renames, `ref` only being accepted
  on `Button`, `Badge` and `Table`, `onRowClick` of `DataTable` now being called
  with `(row, rowIndex)` instead of `({ row, rowIndex })` (1.9.9-alpha-20), and
  UMD users loading dependencies themselves.
- 1.9.9-alpha-21 makes `Search` generic over the type of its results, which is
  inferred from `onSearch` and used by `onSelect`, `displayValue` and
  `displayResult`. `displayResult` can now return a React element (it was typed
  as returning a string). It was built on 2026-12-20 for the user to publish.
- 1.9.9-alpha-27 needs badger-icon 1.1.0. `Icon` accepts `title`, `aria-label`,
  `aria-labelledby` and `fallback`, and its `onClick` is typed as a React event
  handler. An icon that can't be rendered now shows the `missing` icon and logs
  an error instead of throwing (`fallback={false}` throws).
  The compiled `.css` files now include the badger-icon styles, which were
  previously only in the `.scss` files.

## badger-form dependency

The form components come from `@abw/badger-form` (`~/badger/badger-form`, see
its CLAUDE.md). `src/components/Form/index.tsx` wraps them with `Themed()` and
re-exports them, and `src/components/Form/types.ts` re-exports the package's
types as `BadgerFormTypes` and uses `FieldValue` and `FormButtonsProps`.

- The pin is in two places: `dependencies` in `package.json` and
  `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`. Change both together,
  or pnpm refuses a release that is newer than the minimum age.
- Version 2.0.0-alpha-2 adds: `createForm<Values>()` (typed `Form`, `Field`,
  `Fields`, `useForm`), `defineFields<Entity>()`, response/error handling for
  2xx and 400/409/422 statuses with pluggable error adapters (`errorAdapter`),
  an `onSubmit` response type that flows to `onSuccess`, and the
  `@abw/badger-form/zod` entry (`zodValidate`, `formatZodError`). Plain
  `Form`/`Field` still work untyped, so JavaScript use is unchanged.
- Versions 2.0.0-alpha-3 and 4 let a typed field spec or `Field` take the props of a
  custom input (e.g. a search input's `onSearch`), as `unknown`.
- Behaviour changes in alpha-2 that can affect this package: `resetOnSuccess`
  now really defaults to true (a form resets after a successful submit unless
  `resetOnSuccess={false}`); a 500 or other non-4xx status is an error for the
  whole form rather than field errors; `onSubmit` returning nothing is still an
  error.
- Checked on alpha-2: `Themed(BadgerForm.Form)` and the others are untyped, so
  the themed `Form`/`Field` here don't check field names. `Themed(typed.Form)`
  and `Themed(typed.Field)` on the result of `createForm<Values>()` do keep the
  `Values` checking (the `Response` generic is lost). `typecheck` and tests pass.
  `createForm`, `defineFields`, the error adapters and the main types are
  re-exported from `Form/index.tsx`; `@abw/badger-form/zod` is not (it would
  add a zod dependency). `FieldValue` is still the loose union.
- The `badger-form` exports used here: `UseField`, `UseForm`, `useField`,
  `useForm`, `inputClasses`, `statusClasses`, `fieldClass`, `addInputType`,
  `flexGapSpaceClasses`, `Status`, and every component wrapped in
  `Form/index.tsx`.
- Docs under `web/pages/components/form/` describe the form components; a
  TypeScript section was added.

## Commands

    pnpm install
    pnpm dev           # docs site, https://badger-react-ui.local.wardley.org:3012
    pnpm test          # one-off test run (pass a path to narrow it)
    pnpm test:watch    # watch mode
    pnpm test:ui       # vitest UI with coverage
    pnpm typecheck     # src, test, web and the Vite configs
    pnpm lint          # currently fails on `no-explicit-any` errors
    pnpm build         # build:lib, build:docs, build:css

- `vite.config.ts` builds the library and configures tests; `vite.docs.js` is
  the docs site.
- Everything in `dependencies` and `peerDependencies` is external to the
  library build, so anything `src/` imports must be listed there.
- The docs config reads TLS certs from `etc/certs/*.pem` (not in git).
- `docs/` is committed build output for the website and `dist/` is the package
  output. Don't edit either by hand.

## Layout

- `src/index.tsx` public entry; `components/`, `context/`, `elements/`,
  `state/`, `hooks/`, `utils/`.
- `src/components/<Name>/`: `<Name>.tsx`, sub-component files, `types.ts`,
  `index.tsx`, and `Context.ts` where needed. Export new components from
  `src/components/index.tsx`.
- `styles/` SCSS; `styles/components/` has one file per component.
- `test/` mirrors `src/` (not co-located).
- `web/pages/<section>/<name>/index.mdx` docs page, with examples in
  `_examples/<example>/{Component.tsx,index.mdx}`. Navigation is in
  `web/config/sidebar.js`. Many examples are still `.jsx`.

## Component pattern

See `src/components/Button/` for a simple example.

- Wrap the public component with `Themed(Component, 'Name')` from
  `@/src/Theme` and default-export the wrapped version.
- Build class names with `classes()`, `shadowClass()`, `borderClass()` and
  `radiusClass()` from `@/src/utils/classes`.
- Sub-components are replaceable through capitalised props (`Content`,
  `Headline`, `Icon`, ...). The current leaning is not to export or theme them.
- Declare props with `type`, not `interface`: interfaces cause errors when
  passed to `Themed()`.
- `Themed()` returns the same type as the component it wraps, including type
  parameters. `ref` is only accepted on components whose props declare it
  (`Button`, `Badge`, `Table`).
- Slot component types are `*Component` (not `*Type`). Type checks live in
  `test/types/` and use `@ts-expect-error`, so `pnpm typecheck` runs them.

## Code style

- No semicolons, single quotes, 2-space indent, LF, no final newline.
- Imports are often column-aligned; follow the surrounding file.
- Path aliases (`@/src/*`, `@/components/*`, `@/test/*`, ...) are defined in
  `tsconfig.json` and mirrored in `aliases.js` for Vite; keep the two in step.
- Tests use vitest and Testing Library: `test('should ...', ...)`, importing
  from `@/src/index`.