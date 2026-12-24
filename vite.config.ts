import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Local dev/preview stays at `/`. The GitHub Pages workflow sets
// BASE_PATH=/zhuxiaojia-official/ so project-site assets resolve correctly.
const base = process.env.BASE_PATH?.trim() || '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
});
