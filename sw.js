// Offline support: serve the app from cache, refresh the cache in the background.
// Updates therefore show up the second time the app is opened after a deploy.

const CACHE_NAME = 'opening-lab';

const PIECES = ['w', 'b'].flatMap(color =>
  ['K', 'Q', 'R', 'B', 'N', 'P'].map(type => `assets/pieces/${color}${type}.svg`)
);

const APP_FILES = [
  './',
  'css/style.css',
  'vendor/chess.js',
  'data/openings.js',
  'data/courses.js',
  'js/board.js',
  'js/notation.js',
  'js/app.js',
  'manifest.webmanifest',
  'assets/icons/icon.svg',
  'assets/icons/icon-192.png',
  'assets/icons/apple-touch-icon.png',
  ...PIECES,
];

self.addEventListener('install', event => {
  event.waitUntil(cacheAppFiles().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const isOwnFile = request.method === 'GET' && new URL(request.url).origin === self.location.origin;
  if (!isOwnFile) return;

  event.respondWith(serveCachedThenRefresh(event));
});

async function cacheAppFiles() {
  const cache = await caches.open(CACHE_NAME);
  const freshRequests = APP_FILES.map(path => new Request(path, { cache: 'reload' }));

  await cache.addAll(freshRequests);
}

async function serveCachedThenRefresh(event) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(event.request, { ignoreSearch: true });
  const refreshed = fetchAndCache(event.request, cache);

  if (!cached) return refreshed;

  event.waitUntil(refreshed.catch(() => 'offline: keep the cached copy'));
  return cached;
}

async function fetchAndCache(request, cache) {
  const response = await fetch(request, { cache: 'no-cache' });
  if (response.ok) await cache.put(request, response.clone());

  return response;
}
