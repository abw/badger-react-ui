/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import svgr             from 'vite-plugin-svgr'
import tsconfigPaths    from 'vite-tsconfig-paths'
import react            from '@vitejs/plugin-react'
import define           from  './vite.defs.js'
import copy             from 'rollup-plugin-copy'
import dts              from 'vite-plugin-dts'
import pkg              from './package.json' with { type: 'json' }

// Dependencies are installed alongside the library, so they're not bundled
const externals = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies })
const external  = (id: string) =>
  externals.some( name => id === name || id.startsWith(`${name}/`) )

// Global variable names for the UMD build, e.g. @abw/badger-utils => BadgerUtils
const globalName = (id: string) => ({
  'react':             'React',
  'react-dom':         'ReactDOM',
  'react/jsx-runtime': 'ReactJSXRuntime'
})[id] ?? id
  .replace(/^@(abw\/)?/, '')
  .split(/[/-]/)
  .map( word => word.charAt(0).toUpperCase() + word.slice(1) )
  .join('')

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    tsconfigPaths({ loose: true }),
    dts({
      tsconfigPath: './tsconfig.json',
      exclude: [
        'test',
        'web'
      ],
    })
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './test/setup.ts',
    include: ['test/**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    exclude: ['test/setup.ts', 'test/lib'],
    coverage: {
      provider: 'v8',
      reporter: ['html'],
      include: ['src/**/*.{js,jsx,ts,tsx}'],
    },
  },
  define,
  build: {
    // minify: true,
    sourcemap: true,
    lib: {
      entry: 'src/index.tsx',
      name: 'BadgerReactUi',
      fileName: 'badger-react-ui',
    },
    rolldownOptions: {
      external,
      output: {
        globals: globalName,
      },
      plugins: [
        copy({
          targets: [
            {
              src: ['styles/*', '!styles/build'],
              dest: 'dist/styles',
            },
            //{
            //  src: ['src/index.d.ts'],
            //  dest: 'dist',
            //},
          ],
          hook: 'writeBundle'
        })
      ]
    },
  },
})
