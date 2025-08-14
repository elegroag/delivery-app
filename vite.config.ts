import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000, // aumenta el límite a ~1MB
    rollupOptions: {
      output: {
        // separa dependencias grandes en chunks dedicados
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@mui')) return 'mui';
            if (id.includes('react')) return 'react-vendor';
            if (id.includes('@capacitor')) return 'capacitor';
            if (id.includes('@ionic')) return 'ionic';
            return 'vendor';
          }
        },
      },
    },
  },
})
