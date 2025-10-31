import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// Configuration for standalone build (includes React)
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/widget-standalone.jsx'),
      name: 'MyWidget',
      fileName: () => 'my-widget.standalone.js',
      formats: ['iife']
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      }
    },
    outDir: 'dist-standalone'
  },
  define: {
    'process.env.NODE_ENV': '"production"'
  }
})
