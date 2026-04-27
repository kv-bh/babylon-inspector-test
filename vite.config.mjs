import {defineConfig} from 'vite';
import {resolve} from 'node:path';

export default defineConfig(({mode}) => ({
  root: resolve('.'),
  cacheDir: resolve(mode === 'optimized' ? 'temp/optimized' : 'temp/default'),
  base: './',
  server: {
    hmr: false,
    host: '0.0.0.0',
    port: 9000 + (mode === 'optimized' ? 2 : 1),
    strictPort: true,
    open: true,
    fs: {
      strict: true,
    },
  },
  optimizeDeps: {
    force: true,
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react-dom/server',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'scheduler',
      'use-sync-external-store/shim',
      'use-sync-external-store/shim/with-selector',
    ],
    exclude: mode === 'optimized' ? [] : [
      '@babylonjs/addons',
      '@babylonjs/core',
      '@babylonjs/gui',
      '@babylonjs/gui-editor',
      '@babylonjs/inspector',
      '@babylonjs/ktx2decoder',
      '@babylonjs/loaders',
      '@babylonjs/materials',
      '@babylonjs/post-processes',
      '@babylonjs/procedural-textures',
      '@babylonjs/serializers',
      'babylonjs-gltf2interface',
    ],
  },
  build: {
    outDir: resolve('temp/build'),
    emptyOutDir: true,
    minify: false,
    modulePreload: false,
    rollupOptions: {
      input: [
        resolve('index.html'),
      ],
      output: {
        entryFileNames: 'js/[name].js',
      },
    },
  },
}));
