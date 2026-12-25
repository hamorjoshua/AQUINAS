// Optional authoring tool. The PWA builds from committed AVIFs without sharp.
import { mkdir, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { art, links } from '../src/studies/art.js'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
await mkdir('public/art', { recursive: true })

// The plates include sprite sheets. Preserve their original registration.
if (!process.argv.includes('--pieces-only')) {
  for (const file of await readdir('art/plates')) {
    if (!file.endsWith('.webp')) continue
    await sharp('art/plates/' + file)
      .avif({ quality: 52, effort: 4, chromaSubsampling: '4:2:0' })
      .toFile('public/' + file.replace('.webp', '.avif'))
  }
}

for (const [key, { file, plate, quality = 55 }] of Object.entries(art)) {
  if (plate) continue
  const master = sharp('art/' + key + '.png')
  const { width, height } = await master.metadata()
  const aspect = key === 'coast' ? 2 : 1
  if (width !== height * aspect || height < 1024)
    throw Error('Invalid master dimensions for ' + key)
  const size = links.includes(key) ? 128 : 512
  // Leave a little black around the hatching to avoid clipping edge details.
  const inset = Math.round((height * 80) / 1024)
  const side = height - 2 * inset
  await master
    .extract({ left: inset * aspect, top: inset, width: side * aspect, height: side })
    .resize(size, size / aspect)
    .avif({ quality, effort: 4, chromaSubsampling: '4:2:0' })
    .toFile('public/art/' + file)
}
