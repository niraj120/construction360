import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// `--mode share` builds the neutral, shareable version (relative asset paths, no company name/logo).
// Only the files the share page uses are published from dist-share.
export default defineConfig(({ mode }) => {
  const share = mode === 'share'
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Neutral page title for the shareable build.
      { name: 'share-title', transformIndexHtml: (html: string) => (share ? html.replace(/<title>.*?<\/title>/, '<title>Quality 360</title>') : html) },
    ],
    resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
    server: { port: 5173, host: true },
    base: share ? './' : '/',
    build: {
      outDir: share ? 'dist-share' : 'dist',
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            charts: ['recharts'],
            motion: ['framer-motion'],
          },
        },
      },
    },
  }
})
