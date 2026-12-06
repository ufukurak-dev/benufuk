---
name: benufuk.com
world: gece-metro-haritasi (catalog: wayfinding-cartography-signage-midnight-transit-diagram)
---

# Design: Gece Metro Haritası

Site bir şehir ağı haritası gibi okunur. "Ufuk" merkez aktarma istasyonu; her bölüm bir hat, her proje bir durak.

## Renkler

| Rol | Değer | Kullanım |
|---|---|---|
| Emaye zemin | `#0b1230` | Sayfa zemini |
| Emaye 2 / 3 | `#101a40` / `#16224f` | Video ekranı, klavye tuşları |
| Porselen | `#f4f1ea` | Başlıklar, durak noktaları, aktarma halkası |
| Yazı 2 / 3 | `#b9c1de` / `#8a95bd` | Gövde metni / küçük etiketler |
| Çizgi | `rgba(244,241,234,.14)` | Bölüm ayırıcıları, tablo kenarları |
| Kırmızı hat | `#e21d2d` | Projeler, birincil düğme |
| Kobalt hat | `#3a6bff` | Hakkımda |
| Kehribar hat | `#ffc20e` | Kahkaha Sandığı, metin seçimi, imleç |
| Yeşil hat | `#22b14c` | İpuçları |

Her bölüm kendi hat rengini `--hat` değişkeniyle alır (`.kirmizi`, `.kobalt`, `.kehribar`, `.yesil`). Hat rengi sadece hat çizgisinde, durak halkasında ve o bölümün eylem alt çizgisinde kullanılır.

## Yazı

- Görüntü ve etiketler: **Barlow Condensed** 700/400, büyük harf, istasyon levhası aralığı (`letter-spacing` .04 – .14em). Yerel dosyalar `assets/fonts/`.
- Gövde: **Barlow** 400/700, 1.0625rem, satır 1.6, ölçü en fazla 62ch.
- Ölçek: h1 `clamp(5rem,11vw,9.5rem)`, h2 `clamp(2.75rem,6vw,4.5rem)`, durak adı `clamp(1.75rem,3vw,2.25rem)`.

## Bileşenler

- **Ağ haritası** (giriş): SVG, çizgiler yalnızca 45° ve 90° kırılır, kalınlık 9; duraklar porselen dolu halka, yapımdaki durak içi boş ve kesikli hat. Merkez aktarma büyük porselen halka. Telefonda etiketler büyür (24 birim).
- **Durak listesi**: solunda dikey hat çizgisi ve durak halkası olan satırlar. Kutu ya da kart kullanılmaz. Yapımdaki durağa giden hat kesik çizilir.
- **Yatay hat** (Hakkımda): masaüstünde yatay, telefonda dikey.
- **Düğmeler**: birincil kırmızı dolu, ikincil porselen çerçeve; 10px köşe, en az 52px yükseklik, ok simgesi hover'da sağa kayar.
- **Hat durumu tablosu**: renkli şerit + ad + bilgi + ok; bölümlere kısayol.
- **Etiketler**: "Açık" yeşil tonlu, "Yapım aşamasında" kehribar tonlu hap.
- **Kahkaha Sandığı**: emaye gövdeli, dört hat şeritli SVG sandık; kapağı açılınca yanında video ekranı belirir.
- **Alt menü** (≤720px): dört hat renginde sabit alt menü.

## Hareket

- Açılışta hatlar bir kez çizilerek belirir (1.6s, `cubic-bezier(.16,1,.3,1)`), ardından kırmızı hatta tek bir tren noktası gidip gelir.
- Hat izleme: bir durağa, menüye ya da hat satırına gelince o hat parlar, diğerleri %18'e söner.
- `prefers-reduced-motion` açıkken çizim ve tren kapalıdır.

## Kurallar

- Başlıkların üstüne küçük etiket (kicker) konmaz.
- Emoji simge olarak kullanılmaz; simgeler SVG.
- Renkli parlama gölgesi kullanılmaz; gölgeler nötr ve kaydırmalı.
- Logo, marka ya da telifli tasarım kopyalanmaz.
