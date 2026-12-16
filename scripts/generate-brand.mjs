// npm run brand — one vector master for the masthead, icons and link previews.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import sharp from 'sharp'
import pngToIco from 'png-to-ico'

const output = fileURLToPath(new URL('../public/', import.meta.url))
const write = (name, data) => writeFile(output + name, data)
const blue = '#154ee8'
const ink = '#101522'
const name = 'Alma Shriq News'

// Three sweeping cuts through a tilted globe. The negative space stays
// transparent on both the paper masthead and the dark footer.
const globe = `<g transform="rotate(-32 50 50)">
  <path d="M1 40A50 50 0 0 1 97 33C74 9 18 19 1 40Z"/>
  <path d="M0 52C18 25 82 13 99.7 45C77 27 20 49 4.8 71A50 50 0 0 1 0 52Z"/>
  <path d="M9 78.6C27 53 88 33 100 51C100 57 99 63 96.6 68C80 55 34 74 24 92.7A50 50 0 0 1 9 78.6Z"/>
  <path d="M32 96.65C45 77 84 64 94 73.75A50 50 0 0 1 32 96.65Z"/>
</g>`

function svg(width, height, content, grid = `${width} ${height}`) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${grid}" role="img" aria-label="${name}">${content}</svg>\n`
}

const logo = svg(512, 512, `<g fill="${blue}">${globe}</g>`, '100 100')
const icon = svg(
  512,
  512,
  `<rect width="100" height="100" fill="${blue}"/>
  <g transform="translate(11 11) scale(.78)" fill="white">${globe}</g>`,
  '100 100',
)
await write('logo.svg', logo)
await write('favicon.svg', logo)

const png = (source, size) => sharp(Buffer.from(source)).resize(size).png().toBuffer()
await write('logo.png', await png(logo, 512))
for (const size of [180, 192, 512]) {
  await write(size === 180 ? 'apple-icon.png' : `icon-${size}.png`, await png(icon, size))
}
const sizes = [16, 32, 48, 64]
await write('favicon.ico', await pngToIco(await Promise.all(sizes.map((size) => png(logo, size)))))

// Bake the lettering into paths, including the small optical spacing tweaks.
const cache = new URL('.cache/', import.meta.url)
await mkdir(cache, { recursive: true })
const filename = 'source-serif-4-latin-800-normal.woff'
const file = new URL(filename, cache)
const bytes = await readFile(file).catch(async () => {
  const response = await fetch(
    `https://cdn.jsdelivr.net/npm/@fontsource/source-serif-4@5.2.5/files/${filename}`,
  )
  if (!response.ok) throw new Error(`Wordmark font: ${response.status}`)
  const data = Buffer.from(await response.arrayBuffer())
  await writeFile(file, data)
  return data
})
const font = opentype.parse(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
)
const path = font.getPath(name, 0, 0, 100, { letterSpacing: -0.032 })
const { x1, y1, x2, y2 } = path.getBoundingBox()
const width = Math.ceil(x2 - x1 + 2)
const height = Math.ceil(y2 - y1 + 2)
// Keep coordinates separated even where consecutive curves share a command.
const d = path.commands
  .map((c) => {
    const points = [c.x1, c.y1, c.x2, c.y2, c.x, c.y].filter(Number.isFinite)
    return c.type + points.map((n) => Number(n.toFixed(2))).join(' ')
  })
  .join('')
const lettering = `<path transform="translate(${1 - x1} ${1 - y1})" d="${d}"/>`
await write('wordmark.svg', svg(width, height, `<g fill="${ink}">${lettering}</g>`))

const social = svg(
  1200,
  630,
  `<rect width="1200" height="630" fill="${ink}"/>
  <g fill="white" transform="translate(118 256) scale(${962 / (width + 130)})">
    <g fill="#4678ff">${globe}</g>
    <g transform="translate(124 ${(100 - height) / 2})">${lettering}</g>
  </g>`,
)
await write('og-image.png', await png(social, 1200))
await write(
  'site.webmanifest',
  JSON.stringify(
    {
      name,
      short_name: 'ASN',
      start_url: '/',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: blue,
      icons: [
        ...[192, 512].map((size) => ({
          src: `/icon-${size}.png`,
          sizes: `${size}x${size}`,
          type: 'image/png',
        })),
        { src: '/logo.svg', sizes: 'any', type: 'image/svg+xml' },
      ],
    },
    null,
    2,
  ) + '\n',
)
console.log(`Generated ${name} assets, including ${sizes.join('/')}px ICO`)
