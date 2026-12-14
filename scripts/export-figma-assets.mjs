import { createRequire } from 'module'
import { mkdirSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { randomUUID } from 'crypto'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const require = createRequire('/Users/marsel/Figma_AI_Bridge/server/')
const WebSocket = require('ws')

const CHANNEL = 'auto'
const OUT = {
  hero: join(root, 'src/assets/hero'),
  catalog: join(root, 'src/assets/catalog'),
  series: join(root, 'src/assets/series'),
  cta: join(root, 'src/assets/cta'),
  misc: join(root, 'src/assets'),
}

for (const dir of Object.values(OUT)) mkdirSync(dir, { recursive: true })

/** @type {Array<{id:string, file:string, scale?:number}>} */
const EXPORTS = [
  // hero background (.hero + chromatic metal)
  { id: '0:233', file: 'hero/bg.png', scale: 1 },
  // hero grid lines overlay
  { id: '0:236', file: 'hero/grid-lines.png', scale: 2 },
  // hero: bg-only (бутылка+тень, без оверлеев текста)
  { id: '34:1411', file: 'hero/card-025.png', scale: 2 },
  { id: '34:1425', file: 'hero/card-05.png', scale: 2 },
  { id: '34:1439', file: 'hero/card-1.png', scale: 2 },
  { id: '34:1454', file: 'hero/card-15.png', scale: 2 },
  { id: '34:1469', file: 'hero/card-5.png', scale: 2 },
  // catalog: фрейм # photo (image + soft-edge mask), не сырой image и не вся card
  { id: 'I0:457;60:1454', file: 'catalog/m025-01.png', scale: 2 },
  { id: 'I0:458;60:1454', file: 'catalog/m025-02.png', scale: 2 },
  { id: 'I0:459;60:1454', file: 'catalog/m05-01.png', scale: 2 },
  { id: 'I0:460;60:1454', file: 'catalog/m1-01.png', scale: 2 },
  { id: 'I0:461;60:1454', file: 'catalog/m1-02.png', scale: 2 },
  { id: 'I0:462;60:1454', file: 'catalog/m1-03.png', scale: 2 },
  { id: 'I0:463;60:1454', file: 'catalog/m1-04.png', scale: 2 },
  { id: 'I0:464;60:1454', file: 'catalog/m1-05.png', scale: 2 },
  { id: 'I0:465;60:1454', file: 'catalog/m15-01.png', scale: 2 },
  { id: 'I0:466;60:1454', file: 'catalog/m15-02.png', scale: 2 },
  { id: 'I0:467;60:1454', file: 'catalog/m15-03.png', scale: 2 },
  { id: 'I0:468;60:1454', file: 'catalog/m15-04.png', scale: 2 },
  { id: 'I0:469;60:1454', file: 'catalog/m3-01.png', scale: 2 },
  { id: 'I0:470;60:1454', file: 'catalog/m5-01.png', scale: 2 },
  // catalog soon: только иконка бутылки (текст — в вёрстке)
  { id: '60:1475', file: 'catalog/soon-bottle.svg', scale: 1 },
  // catalog card hover corner mark
  { id: '60:1469', file: 'catalog/crop-mark.svg', scale: 1 },
  // series: только image
  { id: 'I2317:1949;17:441', file: 'series/kupola-01.png', scale: 2 },
  { id: 'I2317:1950;17:441', file: 'series/kupola-02.png', scale: 2 },
  { id: 'I2317:1951;17:441', file: 'series/kupola-03.png', scale: 2 },
  { id: '2309:2266', file: 'cta/bottle-neck.png', scale: 2 },
  // CTA soft glow (ellipses + darken), clipped to banner
  { id: '2309:2257', file: 'cta/glow.png', scale: 1 },
  { id: '48:1255', file: 'catalog/drawing.png', scale: 2 },
]

const pending = new Map()
let currentChannel = null

function send(ws, command, params = {}, timeoutMs = 90000) {
  return new Promise((resolve, reject) => {
    const id = randomUUID()
    const request = {
      id,
      type: 'message',
      channel: currentChannel,
      message: { id, command, params: { ...params, commandId: id } },
    }
    const timeout = setTimeout(() => {
      pending.delete(id)
      reject(new Error(`Timeout: ${command} ${params.nodeId || ''}`))
    }, timeoutMs)
    pending.set(id, { resolve, reject, timeout })
    ws.send(JSON.stringify(request))
  })
}

async function main() {
  const ws = new WebSocket('ws://127.0.0.1:3055')

  await new Promise((resolve, reject) => {
    ws.on('open', () => {
      ws.send(JSON.stringify({ type: 'join', channel: CHANNEL }))
    })
    ws.on('error', reject)
    ws.on('message', (raw) => {
      const json = JSON.parse(raw.toString())
      if (json.type === 'system') {
        currentChannel = json.channel || CHANNEL
        resolve()
        return
      }
      if (json.type === 'progress_update') return
      const msg = json.message
      if (msg?.id && pending.has(msg.id)) {
        const req = pending.get(msg.id)
        clearTimeout(req.timeout)
        pending.delete(msg.id)
        if (msg.error) req.reject(new Error(msg.error))
        else req.resolve(msg.result)
      }
    })
  })

  console.log('Connected, exporting', EXPORTS.length, 'nodes…')

  for (const item of EXPORTS) {
    process.stdout.write(`→ ${item.file} (${item.id}) … `)
    try {
      const result = await send(ws, 'export_node_as_image', {
        nodeId: item.id,
        format: 'PNG',
        scale: item.scale ?? 2,
      })
      const buf = Buffer.from(result.imageData, 'base64')
      writeFileSync(join(root, 'src/assets', item.file), buf)
      console.log(`${(buf.length / 1024).toFixed(0)} KB`)
    } catch (err) {
      console.log('FAIL', err.message)
    }
  }

  ws.close()
  console.log('Done')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
