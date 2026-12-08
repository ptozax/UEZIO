import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo at /UEZIO/. Override with BASE_PATH for a custom domain ("/").
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH ?? '/UEZIO/',
})
