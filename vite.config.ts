import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'web',
  plugins: [
    react(),
    {
      name: 'admin-route',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => { if (req.url === '/admin' || req.url === '/admin/') req.url = '/admin.html'; next(); });
      },
    },
  ],
  server: {
    port: 5173,
    host: true,
    // Tunnel (cloudflared / ngrok) orqali kirish uchun
    allowedHosts: true,
    proxy: { '/api': 'http://localhost:8787', '/uploads': 'http://localhost:8787' },
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: { input: { main: resolve(__dirname, 'web/index.html'), admin: resolve(__dirname, 'web/admin.html') } },
  },
});
