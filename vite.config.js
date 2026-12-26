import process from 'node:process'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: process.env.VERCEL ? "/" : "/Sai-Teja-Venkata-Vinay-Adapa/",
  build: { manifest: true, assetsInlineLimit: 0 }
})
