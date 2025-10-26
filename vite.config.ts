import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 5000,
      strictPort: true,
      hmr: {
        clientPort: 443 // Force client to use HTTPS
      },
      watch: {
        usePolling: true, // Enable polling for file changes
        interval: 1000 // Check for changes every second
      },
      // Add middleware for handling client-side routing
      middleware: [
        {
          name: 'spa-fallback',
          enforce: 'pre',
          // Fix TypeScript errors by adding type annotations for middleware params
          handle: (req: any, res: any, next: () => void) => {
            const url = req.url;
            if (!url.includes('.') && !url.startsWith('/api')) {
              req.url = '/';
            }
            next();
          },
        },
      ],
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        '@tanstack/react-query'
      ]
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      target: 'esnext',
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'ui-vendor': ['@radix-ui/react-tooltip', '@radix-ui/react-slot']
          }
        }
      }
    },
    base: '/', 
    define: {
      'import.meta.env.VITE_WORDPRESS_BASE_URL': JSON.stringify(
        env.VITE_WORDPRESS_BASE_URL || 'https://dimact.com/content/wp-json/wp/v2'
      ),
      'import.meta.env.VITE_SITE_BASE_URL': JSON.stringify(
        env.VITE_SITE_BASE_URL || 'https://dimact.com/content/'
      ),
      'import.meta.env.VITE_PUBLIC_URL': JSON.stringify(
        env.VITE_PUBLIC_URL || 'https://alaaalmallah.com'
      )
    }
  }
})
