# Claude Code promptları

Klasördeki üç dosyayı (`CLAUDE.md`, `ontwerp-referentie.dc.html`, bu dosya) boş bir proje klasörüne ya da yeni bir GitHub reposuna koy. Sonra Claude Code'u o klasörde aç ve promptları **sırayla, birer birer** gönder. Her adımın bitmesini bekle, sonucu tarayıcıda kontrol et, sonra bir sonrakine geç.

---

## Adım 1: Kurulum ve ana sayfa

```
CLAUDE.md dosyasını ve ontwerp-referentie.dc.html dosyasını baştan sona oku.

Görev: Bu klasörde Next.js 15 (App Router) + TypeScript + Tailwind projesi kur ve
ontwerp-referentie.dc.html'deki ana sayfayı birebir React bileşenleri olarak yap.

Yapmadan önce:
1. Referanstaki CSS'i incele ve Tailwind temasını (renkler, fontlar, radius, gölgeler) CLAUDE.md'deki tokenlara göre kur.
2. Referanstaki VP_DICT (nl + tr), VP_TYPES, VP_CATS, VP_ROWS, VP_PRODUCTS, VP_ADDON_PRICE, VP_PLAN, VP_PROMO
   verilerini src/data ve src/i18n altına tipli TypeScript dosyaları olarak taşı (fiyatlar cent cinsinden).
3. Fiyat hesabını src/lib/price.ts içinde saf fonksiyonlar olarak yaz ve Vitest ile test et.
4. Bana kısa bir plan göster (bileşen listesi + sıra), sonra uygula.

Sonra bölümleri CLAUDE.md'deki sırayla yap. Bittiğinde `npm run dev` ile çalışır halde olsun,
lint/typecheck/test temiz geçsin. Masaüstü (1440px) ve mobil (390px) görünümü referansla karşılaştır
ve farkları düzelt.
```

## Adım 2: Durum yönetimi ve etkileşimler

```
Zustand + persist ile sepet, favoriler, promo durumu ve indirim kodunu kalıcı yap.
CLAUDE.md bölüm 6'daki tüm davranışların çalıştığını tek tek kontrol et:
arama, mega menü (hover + klavye), mobil menü, sepet çekmecesi (Esc, focus trap),
promo widget (aç/küçült/kopyala/uygula), hero carousel (otomatik + reduced-motion),
ürün sıralarının okları, planlayıcı, FAQ. Eksik ya da hatalı olanları düzelt.
```

## Adım 3: Kategori sayfaları ve SEO

```
Sonuç görünümünü gerçek route'lara çevir (Hollandaca slug'lar):
/trouwkaarten, /verlovingskaarten, /kina-uitnodigingen, /verjaardagsuitnodigingen,
/vrijgezellenfeest-uitnodigingen, /save-the-date, /tafelkaartjes, /programma-menukaarten, /sets.
Filtre (stijl) ve sıralama URL query'de dursun (?stijl=goudfolie&sort=prijs-op).
Her sayfaya Hollandaca metadata, canonical, Open Graph, sitemap.xml, robots.txt
ve ItemList/Product JSON-LD ekle. Ana sayfadaki linkleri bu route'lara bağla.
```

## Adım 4: Ürün sayfası ve canlı önizleme

```
/[categorie]/[model] ürün sayfası yap (Greetz'in kart sayfası gibi, bizim tasarım dilimizle):
- solda büyük kart önizlemesi (ön yüz / arka yüz / zarf sekmeleri),
- sağda form: isimler, tarih, saat, mekan, kısa not → önizlemede CANLI görünsün,
- adet + eklentiler + fiyat özeti (PriceCalculator mantığını yeniden kullan),
- "Proefdruk bestellen" ve "In winkelmand" butonları,
- altında "Bijpassend in deze set" sırası (aynı modelin masa kartı / programı).
Mobilde önizleme üstte, form altta, fiyat + buton alt çubukta sabit.
```

## Adım 5: Sepet ve ödeme (test modu)

```
/winkelmand sayfası ve checkout akışı yap: adres formu (NL postcode + huisnummer doğrulama),
sipariş özeti, indirim kodu alanı. Ödeme için Mollie (iDEAL) entegrasyonunu TEST modunda kur,
API anahtarını .env.local'dan oku (gerçek anahtarı ben ekleyeceğim, sen koda yazma).
Başarılı ödeme sonrası /bedankt sayfası. Sipariş verilerini şimdilik basit bir JSON/SQLite'a yaz.
```

## Adım 6: Yasal ve ölçüm

```
AVG/GDPR uyumlu cookie banner (sadece gerekli cookie'ler varsayılan, analytics ve marketing ayrı onay).
Onay verilince Meta Pixel ve TikTok Pixel yüklensin (ID'ler .env'den).
Footer'a Algemene voorwaarden, Privacybeleid, Retourneren, Contact sayfaları için boş şablon sayfalar ekle
(metin yerine [TEKST VOLGT] yaz, hukuki metni ben dolduracağım).
```

## Adım 7: Son kontrol

```
Tüm siteyi mobil (390px) ve masaüstü (1440px) için gözden geçir. Lighthouse çalıştır,
Performance/Accessibility/SEO sorunlarını düzelt. Kırık link, konsol hatası ve
eksik alt/aria etiketi kalmasın. Sonunda bana yapılanların ve kalan yer tutucuların listesini ver.
```

---

### İpuçları
- Bir şey hoşuna gitmezse çok net yaz: "Header'daki arama kutusu referanstaki kadar geniş değil, referansa göre düzelt."
- Claude Code tasarımı değiştirmek isterse önce sana sormalı; bu kural CLAUDE.md'de yazıyor.
- Marka adı, fiyatlar ve WhatsApp numarası belli olunca tek mesajla değiştirt: "`[merk]` yerine X yaz, fiyatları şu tabloya göre güncelle: …"
