// Kullanıcının notlarını saklar. Her kullanıcı sadece kendi notlarını görür.
import { getUser } from '@netlify/identity'
import { getStore } from '@netlify/blobs'
import type { Config } from '@netlify/functions'

type Not = { id: string; metin: string; zaman: string; bitti: boolean }
type Govde = { id?: string; metin?: string; bitti?: boolean }

const cevap = (veri: unknown, status = 200) => Response.json(veri, { status })

// Origin başlığı bu siteye mi ait? ("null" gibi bozuk değerler de reddedilir)
function ayniSite(req: Request): boolean {
  try { return new URL(req.headers.get('origin') ?? '').host === new URL(req.url).host } catch { return false }
}

export default async (req: Request) => {
  const user = await getUser()
  if (!user) return cevap({ hata: 'Önce giriş yapın.' }, 401)

  const depo = getStore({ name: 'notlar', consistency: 'strong' })
  const oku = async () => {
    const kayit = await depo.getWithMetadata(user.id, { type: 'json' })
    return { notlar: (kayit?.data as Not[] | undefined) ?? [], etag: kayit?.etag }
  }

  if (req.method === 'GET') return cevap((await oku()).notlar)
  if (!['POST', 'PATCH', 'DELETE'].includes(req.method)) return cevap({ hata: 'Desteklenmeyen işlem.' }, 405)

  // Değişiklik yapan isteklerde başka sitelerden gelen istekleri reddet (CSRF koruması)
  if (!ayniSite(req)) return cevap({ hata: 'Geçersiz istek.' }, 403)

  let govde: Govde | null
  try { govde = await req.json() } catch { govde = null }
  if (!govde || typeof govde !== 'object') return cevap({ hata: 'Bozuk istek.' }, 400)

  const metin = String(govde.metin ?? '').trim()
  if (req.method === 'POST') {
    if (!metin) return cevap({ hata: 'Not boş olamaz.' }, 400)
    if (metin.length > 2000) return cevap({ hata: 'Not çok uzun (en fazla 2000 karakter).' }, 400)
  }
  const yeni: Not = { id: crypto.randomUUID(), metin, zaman: new Date().toISOString(), bitti: false }

  // Aynı anda başka bir cihaz da yazdıysa kayıt reddedilir: güncel listeyi okuyup yeniden dene, böylece not kaybolmaz
  for (let deneme = 0; deneme < 8; deneme++) {
    if (deneme) await new Promise(r => setTimeout(r, Math.random() * 60 * deneme))
    const { notlar, etag } = await oku()

    if (req.method === 'POST') {
      if (notlar.length >= 2000) return cevap({ hata: 'Not sınırı doldu, eski notları silin.' }, 400)
      notlar.unshift(yeni)
    } else {
      const i = notlar.findIndex(x => x.id === govde.id)
      if (i < 0) return cevap({ hata: 'Not bulunamadı.' }, 404)
      if (req.method === 'PATCH') notlar[i].bitti = Boolean(govde.bitti)
      else notlar.splice(i, 1)
    }

    const { modified } = await depo.setJSON(user.id, notlar, etag ? { onlyIfMatch: etag } : { onlyIfNew: true })
    if (modified) return cevap(notlar)
  }
  return cevap({ hata: 'Not şu an kaydedilemedi. Yeniden deneyin.' }, 409)
}

export const config: Config = { path: '/api/notlar' }
