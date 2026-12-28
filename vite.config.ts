import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages deployment: set base to repo name
// For custom domain or other hosting, set base to '/'
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/cnc-pcb-presentation/' : '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: true,
    allowedHosts: true
  }
})