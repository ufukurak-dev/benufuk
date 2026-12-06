// Sitenin okuduğu liste: GET /api/sandik
import type { Config } from '@netlify/functions'
import { listeyiGuncelle, listeyiOku } from '../lib/sandik.mts'

export default async () => {
  try {
    // İlk kurulumda depo boşsa listeyi hemen oluştur
    const liste = (await listeyiOku()) ?? (await listeyiGuncelle())
    return Response.json(liste, { headers: { 'Cache-Control': 'public, max-age=600' } })
  } catch (e) {
    console.error(e)
    return Response.json({ guncelleme: null, videolar: [] }, { status: 503 })
  }
}

export const config: Config = { path: '/api/sandik' }
