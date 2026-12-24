import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import pkg from './package.json' with { type: 'json' }

// Don't bundle dependencies: the consuming app installs and bundles them, so it ends up
// with a single copy of React, styled-jsx, lodash, etc.
const deps = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})]
// match the package and any subpath, e.g. react/jsx-runtime, styled-jsx/style
const external = new RegExp(`^(${deps.join('|')})(/.*)?$`)

export default defineConfig({
  plugins: [
    react(),
    babel({
      include: /\.jsx(?:$|\?)/,
      plugins: ['styled-jsx/babel'],
    }),
  ],
  build: {
    outDir: 'build',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: 'src/index.js',
      formats: ['es', 'cjs'],
      // no "type" field in package.json, so .mjs marks the ES build and index.js stays CommonJS
      fileName: (format) => (format === 'es' ? 'index.mjs' : 'index.js'),
    },
    rolldownOptions: {
      external,
      output: {
        // styled-jsx has no "exports" map, so Node's ESM resolver needs the file extension
        paths: { 'styled-jsx/style': 'styled-jsx/style.js' },
      },
    },
  },
})
