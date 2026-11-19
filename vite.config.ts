import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Published at https://<account>.github.io/violin-practice/
export default defineConfig({
  base: '/violin-practice/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: '小提琴练习室',
        short_name: '练琴',
        description: '小提琴入门：一步步学习，配调音器、持续音和节拍器',
        lang: 'zh-CN',
        theme_color: '#8a3b1c',
        background_color: '#faf6f0',
        display: 'standalone',
        orientation: 'any',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        runtimeCaching: [
          {
            // abcjs loads instrument samples (violin, piano, click) from here on first play.
            urlPattern: /^https:\/\/paulrosen\.github\.io\/midi-js-soundfonts\//,
            handler: 'CacheFirst',
            options: {
              cacheName: 'soundfonts',
              expiration: { maxEntries: 600, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  build: {
    // abcjs (sheet music + synth) is most of the bundle; it is precached for offline use.
    chunkSizeWarningLimit: 1200,
  },
  test: {
    environment: 'node',
  },
});
