// Kahkaha Sandığı: YouTube'dan Türkiye'nin son 7 günde en çok izlenen komedi Shorts videolarını toplar.
// Anahtar Netlify ortam değişkeni YOUTUBE_API_KEY'den okunur; sitede hiçbir zaman görünmez.
import { getStore } from '@netlify/blobs'

export type Video = { id: string; baslik: string; kanal: string; izlenme: number; sure: number }
export type Liste = { guncelleme: string; videolar: Video[] }

const ADET = 25            // sandıktaki video sayısı
const GUN = 7              // son kaç günün videoları
const EN_UZUN_SANIYE = 60  // Shorts sınırı
const ARAMALAR = ['komedi', 'komik', 'skeç']

const depo = () => getStore({ name: 'sandik', consistency: 'strong' })

// "PT1M5S" gibi ISO 8601 süreyi saniyeye çevirir
function saniye(iso: string): number {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso || '')
  return m ? (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+(m[3] || 0)) : Infinity
}

async function yt(yol: string, parametre: Record<string, string>) {
  const anahtar = Netlify.env.get('YOUTUBE_API_KEY')
  if (!anahtar) throw new Error('YOUTUBE_API_KEY tanımlı değil')
  const url = new URL(`https://www.googleapis.com/youtube/v3/${yol}`)
  for (const [k, v] of Object.entries(parametre)) url.searchParams.set(k, v)
  url.searchParams.set('key', anahtar)
  const r = await fetch(url)
  if (!r.ok) throw new Error(`YouTube ${yol} hatası: ${r.status} ${(await r.text()).slice(0, 200)}`)
  return r.json()
}

export async function listeyiGuncelle(): Promise<Liste> {
  const sonra = new Date(Date.now() - GUN * 864e5).toISOString()
  const adaylar = new Set<string>()
  for (const q of ARAMALAR) {
    const s = await yt('search', {
      part: 'id', type: 'video', q, regionCode: 'TR', relevanceLanguage: 'tr',
      videoDuration: 'short', videoEmbeddable: 'true', safeSearch: 'strict',
      order: 'viewCount', publishedAfter: sonra, maxResults: '50',
    })
    for (const o of s.items ?? []) if (o.id?.videoId) adaylar.add(o.id.videoId)
  }

  // Ayrıntıları 50'şerli gruplar halinde al ve süzgeçten geçir
  const idler = [...adaylar], videolar: Video[] = []
  for (let i = 0; i < idler.length; i += 50) {
    const d = await yt('videos', { part: 'snippet,contentDetails,status,statistics', id: idler.slice(i, i + 50).join(',') })
    for (const v of d.items ?? []) {
      const sure = saniye(v.contentDetails?.duration)
      const yasSinirli = v.contentDetails?.contentRating?.ytRating === 'ytAgeRestricted'
      const dil = (v.snippet?.defaultAudioLanguage || v.snippet?.defaultLanguage || 'tr').toLowerCase()
      if (sure > EN_UZUN_SANIYE || yasSinirli || !v.status?.embeddable || v.status?.privacyStatus !== 'public') continue
      if (!dil.startsWith('tr')) continue
      videolar.push({ id: v.id, baslik: v.snippet?.title ?? '', kanal: v.snippet?.channelTitle ?? '', izlenme: +(v.statistics?.viewCount ?? 0), sure })
    }
  }
  videolar.sort((a, b) => b.izlenme - a.izlenme)
  const liste: Liste = { guncelleme: new Date().toISOString(), videolar: videolar.slice(0, ADET) }
  // Boş sonuç gelirse eski videoları koru ama denemeyi kaydet (her ziyarette yeniden aramasın, kota korunur)
  const eski = await listeyiOku()
  const kayit = liste.videolar.length ? liste : { guncelleme: liste.guncelleme, videolar: eski?.videolar ?? [] }
  await depo().setJSON('liste', kayit)
  return kayit
}

export async function listeyiOku(): Promise<Liste | null> {
  return (await depo().get('liste', { type: 'json' })) as Liste | null
}
