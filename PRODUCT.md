# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Ufuk'un arkadaşları ve tanıdıkları. Linke telefondan ya da bilgisayardan tıklayıp Ufuk'u tanımak, yaptığı araçları görmek ve kurcalamak için gelirler. İkincil kullanıcı Ufuk'un kendisi: Envanter'deki araçları kendi işlerinde kullanır.

## Product Purpose

benufuk.com, Ufuk'un kişisel sitesi ve kendi yaptığı web araçlarının vitrini. Başarı: ziyaretçi Ufuk'un kim olduğunu birkaç saniyede anlar, projelere ulaşır ve Kahkaha Sandığı'nı açar.

## Positioning

Ufuk'un yapay zekâ ile birlikte ("vibe coding") kendi ihtiyaçlarından doğan, gerçekten çalışan araçlar yapması: tır yakıt/gişe hesabı ve 3D parça gezgini gibi.

## Capabilities and Constraints

- Tek sayfalık site, tamamı `index.html` içinde (CSS ve JS aynı dosyada). Türkçe.
- Statik site; Netlify'da yayında, GitHub `main` dalına push ile otomatik yayınlanır. Build adımı yok.
- Bağlantılı alt sayfalar: `yol-hesap/` (Yol Hesabı), `tir-garaji/` (Tır Garajı, 3D). Bunlar ayrı sayfalar ve kendi görünümleri var.
- Kahkaha Sandığı: tıklanınca açılır ve YouTube Shorts videosu oynatır; video kodları script içindeki `videolar` dizisinde. YouTube gömme, dosya doğrudan açılınca Hata 153 verir; yerel test `python -m http.server` ile.
- Envanter'de 2 açık araç ve ileride eklenecekler için yer var (planlanan: OEM parça kodu bulucu).

## Brand Commitments

- Ad: "Ufuk". Alan adı benufuk.com.
- Dil tonu: tamamen profesyonel, sade ve net (2026-12 itibarıyla eski esprili/oyuncu dilin yerini alır).
- Kesin korunacaklar: projeler (Envanter araçları) ve Kahkaha Sandığı.
- İş bilgisi (şirket adı, meslek, görev) sitede yer almaz.
- Telifli tasarımlar, logolar ve karakterler birebir kopyalanmaz.

## Evidence on Hand

- Gerçek, çalışan iki araç: Yol Hesabı (KGM resmi 2026 gişe tarifeleri ile) ve Tır Garajı (95 parçalı 3D model, Ford Trucks resmi teknik föyünden bilgiler).
- Kişisel bilgiler: oyun oynamayı, arkadaşlarla sohbeti, çay içmeyi ve yeni yerler keşfetmeyi sever; bilgisayar toplama ve tamiriyle ilgilenir; siteyi yapay zekâ ile birlikte geliştirir.
- Fotoğraf, referans, müşteri yorumu yok; uydurulmayacak.

## Product Principles

1. Önce projeler: ziyaretçi araçlara en kısa yoldan ulaşmalı.
2. Az ve doğru söz: profesyonel, abartısız, gerçek olmayan iddia yok.
3. Telefon öncelikli: ziyaretçilerin çoğu linke telefondan gelir.
4. Kahkaha Sandığı sitenin tek oyunbaz anı; geri kalan ciddi ve düzenli.
