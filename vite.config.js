import { defineConfig } from 'vite';
import { resolve } from 'path';
import { cpSync, existsSync } from 'fs';

// Copy non-bundled static assets (js/, images/) into the build output
function copyStaticAssets() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const root = resolve(__dirname, 'FreshBite');
      const out = resolve(__dirname, 'dist');
      for (const dir of ['js', 'images']) {
        const src = resolve(root, dir);
        if (existsSync(src)) cpSync(src, resolve(out, dir), { recursive: true });
      }
    },
  };
}

export default defineConfig({
  root: 'FreshBite',
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'FreshBite/index.html'),
        restaurants: resolve(__dirname, 'FreshBite/restaurants.html'),
        menu: resolve(__dirname, 'FreshBite/menu.html'),
        product: resolve(__dirname, 'FreshBite/product.html'),
        cart: resolve(__dirname, 'FreshBite/cart.html'),
        checkout: resolve(__dirname, 'FreshBite/checkout.html'),
        login: resolve(__dirname, 'FreshBite/login.html'),
        profile: resolve(__dirname, 'FreshBite/profile.html'),
        about: resolve(__dirname, 'FreshBite/about.html'),
        contact: resolve(__dirname, 'FreshBite/contact.html'),
      },
    },
  },
  plugins: [copyStaticAssets()],
});
