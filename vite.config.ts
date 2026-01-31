import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@modules': '/src/modules',
      '@ui': '/src/ui',
      '@pages': '/src/pages',
      '@app': '/src/app',
      '@utils': '/src/utils',
      '@assets': '/src/assets',
    },
  },
  css: {
    modules: {
      scopeBehaviour: 'local'
    }
  }
});