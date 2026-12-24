const scope = self.registration.scope
const prefix = 'aquinas-' + scope + '-'
const cacheName = prefix + '__VERSION__'
const files = __FILES__
const assets = new Set(files.map(file => new URL(file, scope).href))
const index = new URL('index.html', scope).href

async function install() {
  // Fixed URLs (especially index.html) may still be fresh in the HTTP cache
  // from the previous release. Fetch a complete, anonymous copy of this build.
  const requests = [...assets].map(url => new Request(url, {
    cache: 'reload',
    credentials: 'omit',
    redirect: 'error'
  }))
  const existed = await caches.has(cacheName)
  const cache = await caches.open(cacheName)
  try {
    await cache.addAll(requests)
  } catch (error) {
    // addAll is atomic, but opening a new cache leaves an empty bucket on failure.
    if (!existed) await caches.delete(cacheName)
    throw error
  }
  // A long-lived tab can otherwise hold multiple superseded releases on disk.
  // Activate only after addAll commits. Do not force a reload of open studies.
  await self.skipWaiting()
}

async function activate() {
  const previous = (await caches.keys()).filter(key =>
    key !== cacheName && key.startsWith(prefix) && /^[0-9a-f]{16}$/.test(key.slice(prefix.length))
  )
  await Promise.all(previous.map(key => caches.delete(key)))
  await self.clients.claim()
}

self.addEventListener('install', event => event.waitUntil(install()))
self.addEventListener('activate', event => event.waitUntil(activate()))

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(scope) || request.headers.has('Authorization')) return
  const url = new URL(request.url)
  url.hash = ''
  if (request.mode === 'navigate') url.search = ''
  const target = url.href === scope ? index : url.href
  if (!assets.has(target)) return

  // A read from a retiring worker must never recreate its deleted cache.
  event.respondWith(caches.match(target, { cacheName }).then(hit => hit || fetch(request)))
})
