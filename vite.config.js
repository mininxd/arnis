import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src/gui',
  server: {
    port: 3000,
  },
  build: {
    outDir: '../../dist',
    emptyOutDir: true,
  }
});
