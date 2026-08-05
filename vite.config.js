import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        angebote: resolve(__dirname, 'angebote/index.html'),
        yogaKurs: resolve(__dirname, 'yoga-kurs/index.html'),
        yogatherapie: resolve(__dirname, 'yogatherapie/index.html'),
        elternKind: resolve(__dirname, 'eltern-kind-yoga/index.html'),
        psychotherapie: resolve(__dirname, 'psychotherapie/index.html'),
        ueberMich: resolve(__dirname, 'ueber-mich/index.html'),
        galerie: resolve(__dirname, 'galerie/index.html'),
        blog: resolve(__dirname, 'blog/index.html'),
        kontakt: resolve(__dirname, 'kontakt/index.html'),
        newsletter: resolve(__dirname, 'newsletter/index.html'),
        impressum: resolve(__dirname, 'impressum/index.html'),
        datenschutz: resolve(__dirname, 'datenschutz/index.html'),
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
});
