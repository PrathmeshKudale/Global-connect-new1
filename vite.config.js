import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
nexport default defineConfig({
  // When deploying to GitHub Pages at https://<username>.github.io/Global-connect-new1/
  // set the base to the repo name so built assets are referenced correctly.
  base: '/Global-connect-new1/',
  plugins: [react()]
})
