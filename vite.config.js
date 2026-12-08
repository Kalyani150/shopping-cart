import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /<repo-name>/. The deploy workflow sets
  // VITE_BASE to that path; locally it stays '/'.
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
