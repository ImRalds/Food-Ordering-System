import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages project path
  base: '/Food-Ordering-System/',
  plugins: [vue(), tailwindcss()],
})
