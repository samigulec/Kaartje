# Proje: [marka] — online davetiye & kutlama kartları (Hollanda)

Hollanda pazarı için (önce NL, ileride BE/DE) davetiye ve kutlama kartı satan bir web mağazası.
Ürünler: düğün, nişan, kına, doğum günü, bekarlığa veda ve save the date davetiyeleri; ayrıca masa kartı ve program/menü kartları.
Trafik ağırlıklı olarak Instagram ve TikTok reklamlarından gelecek, yani **önce mobil**.

> Bu dosya Claude Code için proje kılavuzudur. Her oturumda önce bunu ve [NOTES.md](NOTES.md) dosyasını oku.

---

## 1. Kaynak tasarım (onaylı)

`ontwerp-referentie.dc.html` = Claude Design'da hazırlanıp onaylanan ana sayfa. **Tasarımın tek doğru kaynağı budur.**

Dosyanın yapısı:
- `<helmet><style>…</style></helmet>` → tüm CSS: renkler, ölçüler, köşe yuvarlaklıkları, breakpoint'ler, animasyonlar.
- `<x-dc>…</x-dc>` → sayfanın markup'ı.
  - `{{t.xxx}}` → metinler, `VP_DICT` sözlüğünden gelir.
  - `{{xxx}}` → `renderVals()` fonksiyonundan gelen değerler.
  - `<sc-for list="{{x}}" as="y">` = `x.map(y => …)`
  - `<sc-if value="{{x}}">` = `{x && …}`
- En alttaki `<script type="text/x-dc">` → içerik ve iş mantığı:
  - `VP_DICT`: NL ve TR metinler
  - `VP_TYPES`: fiyat kademeleri ve eklentiler
  - `VP_CATS`, `VP_ROWS`, `VP_PRODUCTS`
  - `VP_ADDON_PRICE`, `VP_PLAN`, `VP_PROMO`
  - `renderVals()`: filtre, arama, sıralama, fiyat hesabı, planlayıcı, indirim

**Kurallar**
- Bu dosyayı çalıştırmaya ya da birebir gömmeye çalışma. **React bileşenlerine çevir.**
- Görünüm piksel olarak buna yakın olmalı: aynı renkler, fontlar, boşluklar, köşe yuvarlaklıkları ve hover/geçiş efektleri.
- Tasarımı kendi kafana göre değiştirme. Bir şey eksik ya da belirsizse sor.
- İllüstrasyonlar inline SVG. Bunları ayrı bileşenlere taşı (`<CardArt kind="wedding" />` gibi).

---

## 2. Teknoloji

- **Next.js 15** (App Router) + **TypeScript (strict)**
- **Tailwind CSS**: renkler ve tokenlar aşağıdaki tema ayarında tanımlı olsun.
- **next/font/google**: Fredoka (500/600/700, başlıklar, butonlar, fiyatlar) ve Nunito (400/600/700/800, metin).
- **lucide-react** ikonlar. Tasarımdaki ikonlar Lucide; karakter ve kart illüstrasyonları özel SVG.
- **Zustand** + `persist` (localStorage): sepet, favoriler, indirim kodu durumu, promo kutusunun açık/küçük hali.
- Dil: şimdilik **sadece Nederlands**. Metinler `src/i18n/nl.ts` içinde. `tr.ts` dosyasını da referanstaki TR metinlerle oluştur ama yönlendirme ya da dil düğmesi ekleme (ileride açılacak).
- Fiyatları **cent cinsinden tam sayı** olarak sakla, ekranda `€1,30` biçiminde göster (`nl-NL`).
- Kod, değişken ve dosya adları İngilizce; sitede görünen metinler Hollandaca.

### Tasarım tokenları (Tailwind tema)

| Token | Değer | Kullanım |
|---|---|---|
| navy | `#1E2A44` | ana metin, koyu butonlar, footer |
| blue | `#2F5BD3` (hover `#2449B5`) | ana CTA, aktif filtre |
| orange | `#E5532F` | logo vurgusu, rozetler, kalp |
| price | `#D23F22` | fiyatlar |
| muted | `#5B6478` | ikincil metin |
| body2 | `#3D4862` | paragraf |
| line | `#E3E8F0` | kenarlıklar |
| soft | `#F1F5FB` / soft2 `#F4F7FC` | pill, input, panel zemini |
| pastel-sand | `#F7EBDA` | kategori/kart zeminleri |
| pastel-mint | `#DDF3E6` | |
| pastel-rose | `#FBE1EA` | |
| pastel-henna | `#F9D8CE` | |
| pastel-sky | `#DCEBFF` (hero `#EAF2FF`) | |
| pastel-sun | `#FFF0C4` | |
| pastel-lilac | `#ECE6FB` | |
| pastel-peach | `#FFE3D6` | |
| whatsapp | `#1F7A4D` | |

Köşe yuvarlaklıkları: buton 16px, ürün kartı görseli 20px, panel 26–36px, pill tamamen yuvarlak.
Dokunma hedefleri en az 44px. Metin kontrastı en az 4.5:1.

---

## 3. Klasör yapısı (öneri)

```
src/
  app/
    layout.tsx            fontlar, Header, Footer, WhatsApp, PromoWidget, Toast
    page.tsx              ana sayfa
    (ileride) [categorie]/page.tsx, [categorie]/[model]/page.tsx, winkelmand/page.tsx
  components/
    layout/   TopBar, Header, SearchBar, MegaMenu, MobileNav, Footer
    home/     HeroCarousel, SideBanners, QuickLinks, OccasionStrip, ProductRow, PlannerCard, SetCard, Usp, Faq, EditorialBlocks
    product/  ProductCard, CardArt (8 sahne: wedding, engage, kina, bday, bach, std, place, program), FavButton
    pricing/  PriceCalculator, TierTable, AddonList
    cart/     CartDrawer
    ui/       Button, Pill, Toast, Drawer
    promo/    PromoWidget
  data/       categories.ts, products.ts, pricing.ts, plan.ts, promo.ts
  lib/        price.ts (hesaplama, saf fonksiyonlar), search.ts, format.ts
  store/      cart.ts, favorites.ts, ui.ts
  i18n/       nl.ts, tr.ts
```

---

## 4. Ana sayfa (sırasıyla)

1. **TopBar**: lacivert ince şerit, 3 avantaj ve yeşil tikler. Mobilde sadece ilki görünür.
2. **Header** (sticky):
   - logo (zarf ikonu ve `[merk]`)
   - büyük arama kutusu
   - Favorieten (sayaçlı), Inloggen, Winkelmand (sayaçlı)
   - mobilde hamburger menü
3. **Kategori menüsü**:
   - Uitnodigingen ▾, Tafel & programma ▾, Sets, Planner, Prijs berekenen, Proefdruk bestellen (turuncu)
   - ▾ olanlar **mega menü** açar: hover'da ve tıklayınca. İçinde 3 link sütunu ve sağda pastel bir CTA kutusu var.
4. **QuickLinks**: yatay kayan pill linkler.
5. **HeroCarousel** (3 slayt) + sağda 2 küçük banner (Sets, Planner).
   - Slaytlar 7 saniyede bir otomatik geçer. Oklar ve noktalarla kullanıcı da geçebilir.
   - Kullanıcı ana sayfa dışındaysa ya da arama yapıyorsa otomatik geçiş durur.
   - `prefers-reduced-motion`'a saygı göster.
6. **OccasionStrip**: "Wat ga je vieren?" başlığı, 8 yuvarlak pastel ikon. Mobilde yatay kayar.
7. **ProductRow × 4**: Bruiloft & verloving, Kına & vrijgezellen, Verjaardag, Tafel & programma.
   - Yatay kaydırma ve scroll-snap.
   - Ok butonları sırayı yaklaşık 0,8 genişlik kaydırır.
   - "Bekijk alles (n)" linki sonuç görünümünü açar.
8. **Sonuç görünümü**: bir kategori seçilince ya da arama yapılınca ana sayfa bölümlerinin yerine geçer.
   - breadcrumb, başlık, sonuç sayısı
   - sıralama: Aanbevolen / prijs oplopend / prijs aflopend
   - gelegenheid pill'leri ve stijl pill'leri
   - 5 sütunlu grid (mobilde 2 sütun)
   - boş durum mesajı
   - İleride gerçek route'lara (`/bruiloft` vb.) dönüşecek; şimdilik state yeterli, ama route'a çevirmeyi kolaylaştıracak şekilde yaz.
9. **PlannerCard + SetCard** (yan yana):
   - Planner: tarih seçilir, kaç gün kaldığı gösterilir, `VP_PLAN` gün farklarıyla 5 adımlı zaman çizelgesi çıkar. Geçmiş adımlar soluk görünür ve "voorbij" yazar.
10. **PriceCalculator**: ürün select'i, adet slider + hızlı butonlar, kademe tablosu, eklentiler, sticky özet kartı (birim fiyat, satırlar, korting, totaal, besparing).
11. **USP şeridi**, **FAQ** (accordion, ilki açık), **Editorial blokları**, **Footer** (5 sütun, lacivert).
12. **Sabit (fixed) öğeler**:
    - WhatsApp butonu (sağ alt)
    - PromoWidget (WhatsApp'ın üstünde)
    - mobil alt çubuk (toplam fiyat, sepet, Proefdruk)
    - Toast bildirimi

### Ürün kartı
Dikey (4:5) pastel illüstrasyon ve sol altta beyaz etiket. Sağ üstte kalp (favori) butonu.
Altında model adı (Fredoka), "categorie · stijl", "Per stuk **€x,xx**" (fiyat turuncu) ve "Proefdruk" pill butonu.
Görsele ya da isme tıklayınca model fiyat hesaplayıcıda seçilir (ileride ürün sayfasına gidecek).

---

## 5. Fiyat mantığı (`lib/price.ts`, saf fonksiyonlar ve unit test)

- Kategori → tip:
  - `invite`: bruiloft, verloving, kına, verjaardag, vrijgezellen, save the date
  - `place`: tafelkaartjes
  - `program`: programma & menu
- Her tipin 5 kademesi vardır (`VP_TYPES`). Birim fiyat = adede uyan kademenin `base` fiyatı + modelin `add` farkı.
- Minimum adet = ilk kademenin `min` değeri (davetiye 50, diğerleri 20). Altındaki değerler minimuma çekilir.
- Kartlarda gösterilen "vanaf" fiyatı = **2. kademe** (100+ ya da 50+) fiyatı.
- Eklentiler tipe göre değişir:
  - invite: envelop, lakzegel, naametiket
  - place: naam in goudfolie, kaartstandaard
  - program: lint, vellum
  - Fiyatlar `VP_ADDON_PRICE`'ta, adet başı.
  - Stili `seal` olan modellerde lakzegel **inbegrepen** olur: ücret alınmaz ve kutucuk kilitlidir.
- Besparing = (1. kademe base − aktif kademe base) × adet.
- Promo: `WELKOM10` = toplamdan %10 indirim. Proefdruk'larda geçerli değil. Uygulanınca hesaplayıcıda yeşil bir indirim satırı görünür ve toplam düşer.

**Tüm fiyatlar şimdilik örnektir.** Tek yerde (`data/pricing.ts`) durmalı ki kolayca değiştirilebilsin.

---

## 6. Davranışlar

- **Arama**: canlı çalışır. Birden fazla kelimede hepsi eşleşmeli (AND). Ad, kategori, stil ve etiket içinde arar, `nl-NL` küçük harf.
- **Favoriler**: kalple eklenip çıkarılır, kalıcıdır. Header'daki kalp, favoriler görünümünü açar.
- **Sepet** (sağdan açılan çekmece): numuneler ve tek bir paket (seçili model × adet). Satırlar silinebilir. Overlay'e tıklamak ve Esc kapatır. Focus çekmecenin içinde kalır.
- **Mobil menü**: soldan açılan çekmece.
- **PromoWidget**:
  - İlk ziyarette açık gelir. Kapatınca küçük "-10% Welkomstkorting" pill'ine dönüşür. Durum kalıcıdır.
  - "Kopieer" kodu panoya kopyalar.
  - "Code toepassen" indirimi uygular, kutuyu küçültür, sayfayı hesaplayıcıya kaydırır ve toast gösterir.
- **Toast**: 2,4 saniye görünür, `role="status"`.
- Linkler bölümlere yumuşak kaydırma yapar. Sticky header'ın altında kalmamak için `scroll-margin-top` kullan.

---

## 7. Yer tutucular (sahibine sorulacak, uydurma)

- Marka adı: `[merk]`
- Tüm fiyatlar ve numune (proefdruk) fiyatı
- Teslimat süresi: `[X–Y] werkdagen`
- WhatsApp numarası (`https://wa.me/<nummer>`) ve e-posta adresi
- Gerçek ürün fotoğrafları: şimdilik SVG illüstrasyonlar kalır; ileride `next/image` ile değiştirilebilir olsun.
- Sahte müşteri yorumu, sahte istatistik ya da sahte "X kişi şu an bakıyor" gibi şeyler **ekleme**.

---

## 8. Kalite

- Lighthouse mobil hedefi: Performance 90+, Accessibility 95+, SEO 95+.
- Semantik HTML: tüm tıklanabilir öğeler gerçek `<button>` ya da `<a>`. İkon butonlarında `aria-label` olsun.
- `npm run lint`, `npm run typecheck` ve fiyat mantığı için testler (Vitest) temiz geçmeli.
- Her büyük adımdan sonra kısa bir özet yaz ve sıradaki adımı öner.
