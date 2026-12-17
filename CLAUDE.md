# CLAUDE.md

React UI component library (`@abw/badger-react-ui`) styled with Badger CSS.
See README.md for usage, TYPESCRIPT.md for the port, TODO.md for open ideas.

## Current work

The `ts` branch ports the library from JavaScript to TypeScript, with cleanup.
It will be a new major release, so some breaking differences are acceptable.

- Prefer `@abw/react-model` over `@abw/react-context` (better with TypeScript).
- Still on `react-context`: the Range, Search and Pager contexts and
  `src/context/{Dropdown,Menu,Visible}`.
- Already on `react-model`: Select, MultiSelect, Dropdown, DropdownMenu,
  Details, DataTable.
- TYPESCRIPT.md holds the component checklist and open questions. Update it as
  work is completed.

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
- `Themed()` can lose type checking on the wrapped component (e.g. `Table`).

## Code style

- No semicolons, single quotes, 2-space indent, LF, no final newline.
- Imports are often column-aligned; follow the surrounding file.
- Path aliases (`@/src/*`, `@/components/*`, `@/test/*`, ...) are defined in
  `tsconfig.json`; Vite reads them with `vite-tsconfig-paths`.
- Tests use vitest and Testing Library: `test('should ...', ...)`, importing
  from `@/src/index`.