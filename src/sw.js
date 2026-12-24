const prefix = 'aquinas-' + self.registration.scope + '-'
const cacheName = prefix + '__VERSION__'
const files = __FILES__

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const previous = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== cacheName)
    await Promise.all(previous.map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  const path = new URL(request.url)
  path.search = ''
  path.hash = ''
  const target = path.href === self.registration.scope ? 'index.html' : path.href
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(target)) || fetch(request)))
})
