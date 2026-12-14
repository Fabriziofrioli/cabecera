const CACHE = 'cabecera-59e067adacfb'
const FILES = ["./","./manifest.webmanifest","./icono.svg","./icono-192.png","./icono-512.png","./assets/index-DteZtw2Q.js","./assets/atkinson-hyperlegible-mono-latin-ext-wght-normal-CXgNM06D.woff2","./assets/atkinson-hyperlegible-mono-latin-wght-normal-CoA7y8X5.woff2","./assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2","./assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2","./assets/index-D9DYyYKm.css"]
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cabecera-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./', { ignoreVary: true })))
  else e.respondWith(caches.match(e.request, { ignoreVary: true }).then(r => r || fetch(e.request)))
})
