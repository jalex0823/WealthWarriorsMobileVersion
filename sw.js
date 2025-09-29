// Service Worker for WealthWarriors Mobile
// Enables offline gameplay and PWA functionality

const CACHE_NAME = 'wealthwarriors-mobile-v1.0.0';
const urlsToCache = [
  './',
  './game.html',
  './index.html',
  './manifest.json',
  './assets/images/logo.png',
  './src/js/main.js',
  './src/js/gameConfig.js',
  './src/js/mobileGameManager.js',
  './src/js/mobilePlayerController.js',
  './src/js/mobileBillSystem.js',
  './static/css/main.3c9f0674.css',
  './static/css/vendors.77bf307e.css',
  './static/js/main.05be7f44.js',
  './static/js/vendors.b9747405.js'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('📦 Caching WealthWarriors Mobile assets');
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('❌ Error caching assets:', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        
        return fetch(event.request).then((response) => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          
          // Clone the response for caching
          const responseToCache = response.clone();
          
          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(event.request, responseToCache);
            });
          
          return response;
        });
      })
      .catch(() => {
        // If both cache and network fail, show offline page
        if (event.request.destination === 'document') {
          return caches.match('./game.html');
        }
      })
  );
});

// Background sync for game data (future enhancement)
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    console.log('🔄 Background sync triggered');
    // Could sync high scores, game progress, etc.
  }
});

// Push notifications (future enhancement)
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    
    const options = {
      body: data.body,
      icon: './assets/images/logo.png',
      badge: './assets/images/logo.png',
      data: data.url
    };
    
    event.waitUntil(
      self.registration.showNotification(data.title, options)
    );
  }
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow(event.notification.data || './game.html')
  );
});