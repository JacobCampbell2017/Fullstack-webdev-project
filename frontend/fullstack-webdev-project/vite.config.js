import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Dev only: forward /api requests to the Express backend so fetch('/api/...') just works.
  server: { proxy: { '/api': 'http://localhost:5001' } },
});
