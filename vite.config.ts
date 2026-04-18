
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    middlewareMode: false,
    fs: {
      strict: true
    }
  },
  preview: {
    port: 4173,
    strictPort: true
  }
})
