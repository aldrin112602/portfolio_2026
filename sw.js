const ASSET_VERSION = '20261223.1';
const CACHE_NAME = `aldrin-portfolio-${ASSET_VERSION}`;
const versioned = (path) => `${path}?v=${ASSET_VERSION}`;

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  versioned('/site.webmanifest'),
  versioned('/favicon.ico'),
  versioned('/apple-touch-icon.png'),
  versioned('/favicon-16x16.png'),
  versioned('/favicon-32x32.png'),
  versioned('/android-chrome-192x192.png'),
  versioned('/android-chrome-512x512.png'),
  versioned('/assets/pdf/Aldrin Caballero Resume 2027.pdf'),
  versioned('/assets/css/styles.css'),
  versioned('/assets/js/tailwind-config.min.js'),
  versioned('/assets/js/vue-app.js'),
  versioned('/assets/js/aldrin-chatbot.js'),
  versioned('/assets/js/register-service-worker.js'),

  // External assets are cached when their response permits it.
  'https://unpkg.com/vue@3/dist/vue.global.js',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        ASSETS_TO_CACHE.map((url) =>
          cache.add(url).catch((error) => console.warn('Could not cache:', url, error)),
        ),
      );
      await self.skipWaiting();
    }),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((cache) => {
            if (cache !== CACHE_NAME) return caches.delete(cache);
          }),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request)),
  );
});
