# Badger React UI

This is a collection of React UI components using the
[Badger CSS](https://badgerpower.com/badger-css/) styles.

[![blazingly fast](https://blazingly.fast/api/badge.svg?repo=abw%2Fbadger-react-ui)](https://blazingly.fast/hall-of-speed)

## Documentation Website

See the website for documentation and demonstrations.

https://badgerpower.com/badger-react-ui/

## Getting Started

Add the `@abw/badger-react-ui` module to your project using your favourite
package manager.

```bash
## using npm
$ npm add @abw/badger-react-ui

## using yarn
$ yarn add @abw/badger-react-ui

## using pnpm
$ pnpm add @abw/badger-react-ui
```

You can then import the CSS file into your site or application.
You'll also need to import the Badger CSS stylesheet.

For example, to import it into a React app running under Vite, Next.js,
etc., you can import the stylesheets directly into your application.

```js
import '@abw/badger-css/styles/badger.min.css';
import '@abw/badger-react-ui/styles/badger-react-ui.min.css';
```

If you're using SASS / SCSS then you can import the main SCSS source file
into your stylesheet.

```scss
@import '@abw/badger-css/styles/badger.scss';
@import '@abw/badger-react-ui/styles/badger-react-ui.scss';
```

## Upgrading to Version 2

Most code written for version 1 will run without any changes. See the
[upgrade guide](https://badgerpower.com/badger-react-ui/getting-started/upgrading)
for the things that have changed.

The [release notes](https://badgerpower.com/badger-react-ui/getting-started/release-notes)
list the changes in each version.

## Notes for Maintainers

Check out the repository.

```bash
$ git clone https://github.com/abw/badger-react-ui.git
$ cd badger-react-ui
```

Install the dependencies.

```bash
$ pnpm install
```

To run the development server.

```bash
$ pnpm dev
```

To build for production.

```bash
$ pnpm build
```

To build the documentation.

```bash
$ pnpm build:docs
```

To preview the documentation.

```bash
$ pnpm preview
```

Check source code for formatting errors.

```bash
$ pnpm lint
```

# Author

Andy Wardley