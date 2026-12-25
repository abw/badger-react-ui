// These mirror the "paths" in tsconfig.json.  They're defined as Vite aliases
// (rather than using resolve.tsconfigPaths) because they're also imported by
// .jsx and .mdx files which the TypeScript config doesn't cover.
import { fileURLToPath } from 'node:url'

const dir = path => fileURLToPath(new URL(path, import.meta.url))

export default {
  '@/lib':        dir('./lib'),
  '@/src':        dir('./src'),
  '@/styles':     dir('./styles'),
  '@/components': dir('./src/components'),
  '@/context':    dir('./src/context'),
  '@/state':      dir('./src/state'),
  '@/web':        dir('./web'),
  '@/demo':       dir('./web/demo'),
  '@/examples':   dir('./web/examples'),
  '@/page':       dir('./web/page'),
  '@/site':       dir('./web/site'),
  '@/snippets':   dir('./web/snippets'),
  '@/svg':        dir('./web/svg'),
  '@/ui':         dir('./web/ui'),
  '@/utils':      dir('./web/utils'),
  '@/test':       dir('./test'),
  'tmp':          dir('./tmp')
}
