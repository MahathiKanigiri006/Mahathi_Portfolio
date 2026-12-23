import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  base: '/Mahathi_Portfolio/',
  plugins: [react(), tailwindcss()],
})
