import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      workbox: {
        // Stratégies de cache pour les actifs CSS/JS
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
      },
      manifest: {
        name: 'Ma Météo PWA',
        short_name: 'Météo PWA',
        description: 'Une application météo progressive web app',
        theme_color: '#3498db',
        background_color: '#f0f2f5',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'vite.svg', // remplace par /icon-192.png
            sizes: '192x192',
            type: 'image/svg+xml'
          },
          {
            src: 'vite.svg', // remplace par /icon-512.png
            sizes: '512x512',
            type: 'image/svg+xml'
          },
          {
            src: 'vite.svg', // remplace par /icon-512.png
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      },
      devOptions: {
        enabled: true // Active la PWA en mode développement
      }
    })
  ]
});
