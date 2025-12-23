import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: '/',
  // Server configuration
  server: {
    port: 3000, // Preferred port for consistent CORS with randomuser.me API
    strictPort: false, // Use next available port if 3000 is taken
  },
}))
