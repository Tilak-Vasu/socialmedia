import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


export default defineConfig({
  plugins: [react()],
  server: {
    cors: {
      origin: [
        'https://accounts.google.com',
        'https://www.googleapis.com',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:8000', // your Django backend
        'http://127.0.0.1:8000'
      ],
      credentials: true
    }
  }
})