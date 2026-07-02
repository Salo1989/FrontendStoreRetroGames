import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Enable React Fast Refresh and JSX handling through Vite.
  plugins: [react()],
})
