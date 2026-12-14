import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // Year the site was built, for the prerendered footer
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  // The server build only feeds the prerender script; it needs no static files
  publicDir: isSsrBuild ? false : 'public',
}))
