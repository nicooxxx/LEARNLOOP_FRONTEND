/// <reference types="vite/client" />

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@components': resolve(__dirname, './src/components'),
      '@pages': resolve(__dirname, './src/pages'),
      '@': resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      // Leitet alle Anfragen mit /api an das Backend weiter
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        // secure: false,
        //rewrite: path => path.replace(/^\/api/, '')
      },
    },
  },
});
