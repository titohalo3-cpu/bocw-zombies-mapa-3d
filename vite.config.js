import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { origenLoadouts } from './src/config/loadouts.js'

// Inserta en la CSP de index.html el dominio de la web de loadouts (si está configurada)
const cspLoadouts = {
  name: 'csp-loadouts',
  transformIndexHtml: (html) => html.replace('__FRAME_SRC__', origenLoadouts() || "'none'")
}

// base relativa: funciona igual en GitHub Pages (/<repo>/) y en Vercel
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), cspLoadouts],
  // three.js va en el chunk diferido de MapScene (import() dinámico en App.jsx); pesa ~1 MB sin comprimir
  build: { chunkSizeWarningLimit: 1100 }
})
