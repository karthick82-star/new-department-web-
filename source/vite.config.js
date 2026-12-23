import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      // For local dev, run the PHP backend with:
      //   cd api && php -S localhost:8000
      // and requests to /api/* from the Vite dev server will be
      // forwarded there. In production this proxy isn't used at
      // all — the built site and /api/* live on the same domain.
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('react-dom') || id.includes('react-router') || /node_modules[\\/]react[\\/]/.test(id)) {
            return 'react-vendor';
          }
          if (id.includes('framer-motion') || id.includes('gsap')) {
            return 'animation-vendor';
          }
          if (id.includes('lucide-react') || id.includes('react-hot-toast') || id.includes('axios')) {
            return 'ui-vendor';
          }
          return 'vendor';
        },
      },
    },
  },
});
