import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const pages = ['index', 'products', 'product', 'cart', 'checkout', 'orders', 'login', 'signup'];

export default defineConfig({
  server: { port: 5500, strictPort: true },
  preview: { port: 5500, strictPort: true },
  build: {
    rolldownOptions: {
      input: pages.map(page => fileURLToPath(new URL(`./${page}.html`, import.meta.url))),
    },
  },
});
