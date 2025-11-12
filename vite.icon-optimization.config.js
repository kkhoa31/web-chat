// Vite Icon Bundle Optimization Configuration
// This file can be merged with your existing vite.config.ts

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/lib': path.resolve(__dirname, './src/lib'),
      '@/hooks': path.resolve(__dirname, './src/hooks'),
      '@/icons': path.resolve(__dirname, './src/components/icons'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Lucide React core (small since we use tree shaking)
          'lucide-react': ['lucide-react'],

          // Other vendor chunks
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router-dom'],
          'vendor-radix': ['@radix-ui/react-dialog', '@radix-ui/react-sheet'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: [
      'lucide-react',
      'react',
      'react-dom',
      'react-router-dom',
    ],
  },
});