import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load environment variables based on mode
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react({
        // Use SWC for faster development builds
        devTarget: 'esnext',
      }),
      tailwindcss(),
    ],

    // Resolve configuration with multiple aliases
    resolve: {
      alias: {
        '~': path.resolve(import.meta.dirname, './src'),
        '@': path.resolve(import.meta.dirname, './src'),
        '@/components': path.resolve(import.meta.dirname, './src/components'),
        '@/pages': path.resolve(import.meta.dirname, './src/pages'),
        '@/utils': path.resolve(import.meta.dirname, './src/utils'),
        '@/hooks': path.resolve(import.meta.dirname, './src/hooks'),
        '@/services': path.resolve(import.meta.dirname, './src/services'),
        '@/stores': path.resolve(import.meta.dirname, './src/store'),
        '@/types': path.resolve(import.meta.dirname, './src/types'),
        '@/assets': path.resolve(import.meta.dirname, './src/assets'),
        '@/styles': path.resolve(import.meta.dirname, './src/styles'),
      },
    },

    // Enhanced server configuration with security and performance
    server: {
      port: parseInt(env.VITE_PORT || '3000'),
      host: env.VITE_HOST === 'false' ? 'localhost' : true,
      open: env.VITE_AUTO_OPEN === 'true',
      strictPort: env.VITE_STRICT_PORT === 'true',

      // Enhanced security options
      cors: {
        origin: env.VITE_CORS_ORIGIN ? env.VITE_CORS_ORIGIN.split(',') : true,
        credentials: true,
      },

      // File system security
      fs: {
        strict: true,
        deny: [
          '.env',
          '.env.*',
          '**/.git/**',
          '**/coverage/**',
        ],
        // Allow access to workspace root and node_modules for Vite internals
        allow: ['..'],
      },

      // Allowed hosts for security
      allowedHosts: env.VITE_ALLOWED_HOSTS ? env.VITE_ALLOWED_HOSTS.split(',') : true,

      // Enhanced proxy configuration with HTTP/2 support
      proxy: {
        '/api': {
          target: env.VITE_API_URL || 'http://localhost:8000',
          changeOrigin: true,
          secure: env.VITE_PROXY_SECURE !== 'false',
          rewrite: (path: string) => path.replace(/^\/api/, ''),
          // Enhanced proxy options for Vite 7.2+
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              console.log('proxy error', err)
            })
            proxy.on('proxyReq', (_proxyReq, req, _res) => {
              console.log('Sending Request to the Target:', req.method, req.url)
            })
            proxy.on('proxyRes', (proxyRes, req, _res) => {
              console.log('Received Response from the Target:', proxyRes.statusCode, req.url)
            })
          },
        },
      },

      // Performance optimizations
      warmup: {
        clientFiles: [
          './src/main.tsx',
          './src/features/auth/pages/Login.tsx',
          './src/components/layouts/MainLayout.tsx',
        ],
      },

      // HMR configuration
      hmr: {
        overlay: true,
        port: parseInt(env.VITE_HMR_PORT || '3000'),
      },
    },

    // Enhanced build configuration with modern options
    build: {
      // Modern target with better performance
      target: 'esnext',
      outDir: 'dist',
      emptyOutDir: true,

      // Advanced source mapping for debugging
      sourcemap: mode === 'development' ? true : 'hidden',

      // Enhanced minification options
      minify: 'esbuild',
      cssMinify: 'esbuild',

      // Asset optimization
      assetsInlineLimit: 4096,
      assetsDir: 'assets',

      // Module preloading for performance
      modulePreload: {
        polyfill: true,
        resolveDependencies: (_filename, deps) => {
          return deps.filter((dep) => !dep.includes('.css'))
        },
      },

      // Advanced chunk splitting strategy
      rollupOptions: {
        output: {
          // Enhanced manual chunks with better splitting
          manualChunks: (id) => {
            // React ecosystem
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router')) {
              return 'react-vendor'
            }

            // UI components
            if (id.includes('@radix-ui') || id.includes('@headlessui') || id.includes('framer-motion')) {
              return 'ui-vendor'
            }

            // State management and data fetching
            if (id.includes('@tanstack') || id.includes('zustand') || id.includes('redux')) {
              return 'state-vendor'
            }

            // Form handling
            if (id.includes('react-hook-form') || id.includes('zod') || id.includes('@hookform')) {
              return 'form-vendor'
            }

            // Charts and visualization
            if (id.includes('recharts') || id.includes('d3') || id.includes('chart.js')) {
              return 'chart-vendor'
            }

            // Utility libraries
            if (id.includes('lodash') || id.includes('date-fns') || id.includes('ky') || id.includes('axios')) {
              return 'utils-vendor'
            }

            // CSS and styling
            if (id.includes('.css') || id.includes('.scss') || id.includes('.sass')) {
              return 'styles-vendor'
            }

            // Keep other dependencies separate
            if (id.includes('node_modules')) {
              return 'vendor'
            }
          },

          // Optimized chunk naming
          chunkFileNames: (chunkInfo) => {
            const facadeModuleId = chunkInfo.facadeModuleId
            if (facadeModuleId) {
              const fileName = facadeModuleId.split('/').pop() ?? 'chunk'
              return `js/${fileName.replace(/\.[^/.]+$/, '')}-[hash].js`
            }
            return 'js/[name]-[hash].js'
          },

          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const assetName = assetInfo.names?.[0] ?? ''
            const info = assetName.split('.') ?? []
            const ext = info[info.length - 1] ?? ''
            if (/\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/i.test(assetName)) {
              return 'media/[name]-[hash].[ext]'
            }
            if (/\.(png|jpe?g|gif|svg)(\?.*)?$/i.test(assetName)) {
              return 'images/[name]-[hash].[ext]'
            }
            if (/\.(woff2?|eot|ttf|otf)(\?.*)?$/i.test(assetName)) {
              return 'fonts/[name]-[hash].[ext]'
            }
            return `${ext}/[name]-[hash].[ext]`
          },
        },

        // External dependencies for better caching
        external: mode === 'production' ? [] : [],
      },

      // Performance and reporting
      chunkSizeWarningLimit: 1000,
      reportCompressedSize: true,

      // Generate manifest for PWA/SSR
      manifest: mode === 'production',

      // License generation for compliance
      license: mode === 'production' ? 'LICENSE' : false,
    },

    // Enhanced dependency optimization
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        '@tanstack/react-query',
        'zustand',
        'react-hook-form',
        'zod',
        'date-fns',
        'lodash-es',
      ],
      exclude: [
        // Exclude electron-specific dependencies
        'electron',
        // Exclude large dependencies that are only used in specific cases
        'monaco-editor',
        'pdf-lib',
      ],
    },

    // Environment variables configuration
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
      __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
    },

    // CSS configuration
    css: {
      devSourcemap: mode === 'development',
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/styles/variables.scss";`,
        },
      },
    },

    // Preview configuration for production builds
    preview: {
      port: parseInt(env.VITE_PREVIEW_PORT || '4173'),
      host: env.VITE_PREVIEW_HOST === 'false' ? 'localhost' : true,
      open: env.VITE_PREVIEW_AUTO_OPEN === 'true',
    },

    // Experimental features (use with caution)
    experimental: {
      // Enable Rolldown for better performance when ready
      // buildRollover: true,
    },
  }
})
