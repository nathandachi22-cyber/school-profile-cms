import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  base: command === 'build' && !process.env.VERCEL ? '/school-profile-cms/' : '/',
  plugins: [
    {
      name: 'root-index',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          if (request.url === '/') {
            request.url = '/index.html';
          }
          next();
        });
      },
    },
  ],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
}));