import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // In Docker the backend runs in a separate container, so docker-compose sets
    // API_PROXY_TARGET=http://backend:5000. Locally it falls back to localhost.
    proxy: { '/api': globalThis.process?.env?.API_PROXY_TARGET || 'http://localhost:5000' }
  }
})