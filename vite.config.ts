import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' sorgt dafür, dass die App auch auf GitHub Pages
// (unter https://<name>.github.io/<repo>/) korrekt lädt.
export default defineConfig({
  plugins: [react()],
  base: './',
})
