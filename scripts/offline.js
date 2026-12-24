import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => relative('dist', join(entry.parentPath, entry.name)).split(sep).join('/'))
  .filter(file => file !== 'sw.js')
  .sort()
const worker = readFileSync('src/sw.js', 'utf8')
const hash = createHash('sha256').update(worker)
for (const file of files) hash.update(file).update(readFileSync('dist/' + file))
const version = hash.digest('hex').slice(0, 16)
writeFileSync('dist/sw.js', worker.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files)))
