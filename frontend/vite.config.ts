import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Les appels /api sont redirigés vers le backend Spring Boot (port 8080 par défaut).
// Pour un autre port : API_TARGET=http://localhost:8081 npm run dev
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': process.env.API_TARGET ?? 'http://localhost:8080',
    },
  },
});
