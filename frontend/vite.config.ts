import { defineConfig, type Plugin } from 'vite';

// lit-html 3.3.3 ends HTML comments only at "-->", while HTML parsers also
// accept "--!>". Patch the dependency during bundling so the shipped bundle
// recognizes both comment endings and CodeQL's js/bad-tag-filter query does not
// report the upstream regex in frontend/dist.
function litCommentEndPlugin(): Plugin {
  return {
    name: 'lit-comment-end',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('lit-html') || !code.includes('/-->/g')) return null;
      return { code: code.replace('/-->/g', '/--!?>/g'), map: null };
    }
  };
}

export default defineConfig({
  plugins: [litCommentEndPlugin()],
  build: {
    outDir: 'dist',
    manifest: true,
    target: 'es2021'
  },
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:8765',
      '/login': 'http://127.0.0.1:8765',
      '/first-run': 'http://127.0.0.1:8765'
    }
  }
});
