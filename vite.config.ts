import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves this repo at https://lahlan-h.github.io/resume/
  base: '/resume/',
  plugins: [react()],
})
