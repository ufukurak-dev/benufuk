// Her sabah 07:00'de (Türkiye saati, 04:00 UTC) Kahkaha Sandığı listesini yeniler.
// Netlify panelinden "Run now" ile elle de çalıştırılabilir.
import type { Config } from '@netlify/functions'
import { listeyiGuncelle } from '../lib/sandik.mts'

export default async () => {
  const liste = await listeyiGuncelle()
  console.log(`Kahkaha Sandığı güncellendi: ${liste.videolar.length} video`)
}

export const config: Config = { schedule: '0 4 * * *' }
