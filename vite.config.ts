import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/robot-hero/', 
  server: {
    host: '0.0.0.0', // network access
    port: 5173,
    strictPort: true,
  },
})
