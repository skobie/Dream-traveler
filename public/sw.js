// Dream Traveler Service Worker (Tier 2 Caching)
// Provides offline-first caching for background sequence images

const CACHE_NAME = 'dream-traveler-images-v1';
const CACHE_VERSION = 1;

// Generate all 120 frame URLs
const generateImageUrls = () => {
    const urls = [];
    for (let i = 1; i <= 120; i++) {
        const paddedIndex = i.toString().padStart(3, '0');
        urls.push(`/images/sequence background/ezgif-frame-${paddedIndex}.jpg`);
    }
    return urls;
};

const IMAGE_URLS = generateImageUrls();

// Install event - cache all images
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installing...');
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[Service Worker] Caching images...');
            // Cache images in batches to avoid overwhelming the browser
            const batchSize = 20;
            const batches = [];

            for (let i = 0; i < IMAGE_URLS.length; i += batchSize) {
                const batch = IMAGE_URLS.slice(i, i + batchSize);
                batches.push(cache.addAll(batch).catch(err => {
                    console.warn('[Service Worker] Failed to cache batch:', err);
                }));
            }

            return Promise.all(batches);
        }).then(() => {
            console.log('[Service Worker] All images cached!');
            return self.skipWaiting(); // Activate immediately
        })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activating...');
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('[Service Worker] Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            return self.clients.claim(); // Take control immediately
        })
    );
});

// Fetch event - serve from cache first, fallback to network
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Only intercept requests for our sequence images
    if (url.pathname.includes('/images/sequence background/')) {
        event.respondWith(
            caches.match(event.request).then((response) => {
                if (response) {
                    // Cache hit - return cached version
                    return response;
                }

                // Cache miss - fetch from network and cache it
                return fetch(event.request).then((networkResponse) => {
                    // Clone the response before caching
                    const responseToCache = networkResponse.clone();

                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseToCache);
                    });

                    return networkResponse;
                }).catch((error) => {
                    console.error('[Service Worker] Fetch failed:', error);
                    throw error;
                });
            })
        );
    }
    // Let other requests pass through normally
});

// Message event - for communication with the app
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }

    if (event.data && event.data.type === 'GET_CACHE_STATUS') {
        caches.open(CACHE_NAME).then((cache) => {
            return cache.keys();
        }).then((keys) => {
            event.ports[0].postMessage({
                cached: keys.length,
                total: IMAGE_URLS.length
            });
        });
    }
});
