import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    devSourcemap: true, // ✅ Enables CSS source maps in dev
  },
  base: process.env.VITE_BASE_PATH || "/avsolutions",
})
