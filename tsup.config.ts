import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: { 'physics-toast': 'src/physics-toast.js' },
    format: ['esm'],
    outExtension: () => ({ js: '.esm.js' }),
    injectStyle: true,
    minify: false,
    outDir: 'dist',
    clean: true,
  },
  {
    entry: { 'physics-toast': 'src/physics-toast.js' },
    format: ['iife'],
    globalName: 'PhysicsToast',
    outExtension: () => ({ js: '.umd.js' }),
    injectStyle: true,
    minify: true,
    outDir: 'dist',
  },
]);
