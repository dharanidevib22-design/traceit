import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/traceit/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
