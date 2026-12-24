import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../src/sw.js', import.meta.url), 'utf8')
const scope = 'https://example.org/AQUINAS/'
const prefix = 'aquinas-' + scope + '-'
const files = ['index.html', 'assets/app.js']

test('regenerating the worker does not include itself or create a new release', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'aquinas-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  mkdirSync(join(cwd, 'src'))
  mkdirSync(join(cwd, 'dist/assets'), { recursive: true })
  writeFileSync(join(cwd, 'src/sw.js'), source)
  const build = fileURLToPath(new URL('../scripts/offline.js', import.meta.url))
  function bundle(value) {
    for (const file of files) writeFileSync(join(cwd, 'dist', file), value)
    execFileSync(process.execPath, [build], { cwd })
    return readFileSync(join(cwd, 'dist/sw.js'), 'utf8')
  }
  const first = bundle('one')
  assert.equal(bundle('one'), first)
  assert.notEqual(bundle('two'), first)
})

// Run the actual event handlers with a shared, origin-wide CacheStorage stand-in.
function worker(storage, version, fail = false) {
  const events = {}
  const steps = []
  const caches = {
    has: async (key) => storage.has(key),
    keys: async () => [...storage.keys()],
    delete: async (key) => storage.delete(key),
    match: async (url, { cacheName }) => storage.get(cacheName)?.get(url),
    async open(key) {
      if (!storage.has(key)) storage.set(key, new Map())
      return {
        async addAll(requests) {
          if (fail) throw new Error('Failed asset')
          for (const req of requests) {
            assert.equal(req.cache, 'reload')
            assert.equal(req.credentials, 'omit')
            assert.equal(req.redirect, 'error')
            storage.get(key).set(req.url, version)
          }
          steps.push('cached')
        },
      }
    },
  }
  const self = {
    registration: { scope },
    addEventListener: (type, fn) => {
      events[type] = fn
    },
    skipWaiting: async () => steps.push('skipWaiting'),
    clients: { claim: async () => steps.push('claim') },
  }
  const code = source.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files))
  runInNewContext(code, { self, caches, URL, Request, fetch: async (req) => 'network ' + req.url })
  return {
    steps,
    install: () => events.install({ waitUntil: (promise) => promise }),
    activate: () => events.activate({ waitUntil: (promise) => promise }),
    request(url, options = {}) {
      let result
      const request = { url, method: 'GET', headers: new Headers(), ...options }
      events.fetch({
        request,
        respondWith: (promise) => {
          result = promise
        },
      })
      return result
    },
  }
}

const first = '0123456789abcdef'
const second = 'fedcba9876543210'

test('activation removes only obsolete releases in this exact scope', async () => {
  const other = [
    'unrelated',
    prefix + 'settings',
    prefix + 'nested/-' + first,
    'aquinas-https://example.org/-' + first,
  ]
  const storage = new Map(other.map((key) => [key, new Map()]))
  const old = worker(storage, first)
  await old.install()
  await old.activate()
  const next = worker(storage, second)
  await next.install()
  assert.equal(await old.request(scope), first)
  await next.activate()
  assert.deepEqual(next.steps, ['cached', 'skipWaiting', 'claim'])
  assert.equal(await next.request(scope), second)
  assert.equal(await old.request(scope), 'network ' + scope)
  assert.deepEqual([...storage.keys()], [...other, prefix + second])
})

test('a failed install preserves the working build and leaves no empty cache', async () => {
  const storage = new Map()
  const old = worker(storage, first)
  await old.install()
  for (const version of [second, first]) {
    const failed = worker(storage, version, true)
    await assert.rejects(failed.install(), /Failed asset/)
    assert.deepEqual(failed.steps, [])
    assert.equal(await old.request(scope), first)
    assert.deepEqual([...storage.keys()], [prefix + first])
  }
})

test('only static manifest entries are served and reading or searching adds no entries', async () => {
  const storage = new Map()
  const current = worker(storage, first)
  await current.install()
  assert.equal(await current.request(scope + '?source=share#heaven', { mode: 'navigate' }), first)
  assert.equal(await current.request(scope + 'assets/app.js'), first)
  assert.equal(current.request(scope + 'index.html', { method: 'POST' }), undefined)
  assert.equal(
    current.request(scope, { headers: new Headers({ Authorization: 'test' }) }),
    undefined,
  )
  for (const url of [
    scope + 'search?q=angel',
    scope + 'assets/app.js?other',
    scope + 'sw.js',
    'https://example.org/other/',
    'https://other.example.org/AQUINAS/',
  ]) {
    assert.equal(current.request(url), undefined)
  }
  assert.deepEqual(
    [...storage.get(prefix + first).keys()],
    files.map((file) => scope + file),
  )
})
