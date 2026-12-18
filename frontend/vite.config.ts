import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    manifest: true,
    target: 'es2021'
  },
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:8765',
      '/first-run': 'http://127.0.0.1:8765'
    }
  }
});
