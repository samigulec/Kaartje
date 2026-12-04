# Ürün Fikirleri, İnceleme Notları ve Claude Handoff

> Bu dosya, mağazanın kullanıcı deneyimi incelemesi, yapılan düzeltmeler ve fiziksel ürün referansına göre belirlenen ürün/dönüşüm fikirlerini içerir. Claude Code ile ortak çalışma notudur.

---

## 1. Yapılan İnceleme ve Düzeltmeler (Tamamlandı)

Ana sayfa masaüstü (`1440px`) ve mobil (`390px`) görünümlerde test edildi ve aşağıdaki düzeltmeler uygulandı:

- **Arama (Hollanda klavye uyumu):** `src/lib/search.ts` içindeki `normalizeText` fonksiyonuna diyakritik ve noktasız `ı → i` normalizasyonu eklendi (`"kina"` araması artık `"Kına-avond"` modellerini buluyor; Vitest testi eklendi).
- **Arama scroll davranışı:** `SearchBar` içinde sayfa aşağıdayken arama yapıldığında sayfa otomatik olarak sonuçlar bölümüne (`#producten`) kayıyor.
- **Mega menü etkileşimi:** `CategoryNav`'da hover ile açılıp hemen tıklandığında menünün kapanma çakışması giderildi; klavyeyle menü dışına çıkınca (`onBlur`) otomatik kapanıyor.
- **Mobil navigasyon ve alt çubuk:**
  - `MobileNav` çekmecesine eksik olan **Sets**, **Alle modellen** ve alt kısımda **Proefdruk bestellen** CTA butonu eklendi.
  - `MobileBar` sepet butonuna ürün sayısı rozeti eklendi.
  - `Footer` mobil alt boşluğu (`pb-[168px]`) artırıldı; sabit alt çubuk ve WhatsApp butonu artık telif satırını kapatmıyor.
  - `HeroCarousel` mobil için yatay parmakla kaydırma (swipe) desteği kazandı.
- **Sepet ve tepkisiz butonlar:**
  - `CartDrawer` boşken `"Bestelling afronden"` butonu pasif (`disabled`); doluyken ve header'daki `"Inloggen"` tıklandığında bilgilendirici toast gösteriyor.
  - `WELKOM10` indirimi aktifken sepet içindeki paket satırında indirim tutarı gösteriliyor.
  - Zaten sepette olan `"✓ In mandje"` butonuna tekrar tıklandığında `CartDrawer` açılıyor.
- **Hesaplayıcı ve ürün kartı senkronizasyonu:**
  - `useCalculator.setProduct`, masa kartı (`min 20`) → davetiye (`min 50`) geçişinde store'daki `qty` değerini yeni ürünün minimumuna çekiyor.
  - Aynı karta ikinci kez tıklandığında hesaplayıcıya scroll garantilendi.
- **Görsel ve erişilebilirlik:**
  - `CardArt` SVG metinlerinde `var(--font-fredoka)` kullanıldı ve `"PROGRAM"` yazısı kart kenarından taşmayacak şekilde ölçeklendi.
  - `PlannerCard` ve `PromoWidget` alt notlarının tipografi ve üst boşlukları tasarıma göre düzeltildi.
  - `ProductRow` okları yalnızca satır yatay olarak taşabiliyorsa görünüyor ve sınırda pasifleşiyor.
  - `QuickLinks`, `ResultsView`, `SearchBar` temizleme butonu ve `PromoWidget` butonları 44px dokunma hedefine getirildi; `globals.css`'e klavye `:focus-visible` halkası eklendi.

---

## 2. Ürün & Dönüşüm Fikirleri (Sahip Onayıyla Değerlendirilecek)

Fiziksel ürün referansına (el yapımı yırtık kenarlı pamuk kağıt nişan davetiyesi + kahverengi saten kurdeleli zarf, İngilizce başlık + Türkçe davet metni + Hollanda mekan adresi) göre önerilen geliştirmeler:

### A. Yeni Stil & Eklenti: El Yapımı Pamuk Kağıt (`geschept papier`) + Saten Kurdele (`satijnen lint`)
- **Sorun:** Mevcut 4 stil (`foil`, `acetate`, `seal`, `minimal`) arasında yırtık kenarlı el yapımı pamuk kağıt (`geschept papier / scheprand`) yok; `ribbon` (kurdele) eklentisi de şu an sadece `program` tipinde mevcut, `invite` (davetiye) tipinde yok.
- **Öneri:**
  - Stiller arasına **`Geschept papier`** (TR: `El yapımı pamuk kağıt`) eklenmesi.
  - Davetiye eklentilerine **`Satijnen lint`** (saten kurdele) ve renk seçeneği (örn. kahve, krem, bordo, zümrüt) eklenmesi.
  - İlgili ürünlerin `src/data/products.ts` ve `src/data/pricing.ts` içine tek merkezden tanımlanması.

### B. Görsel Ton Köprüsü (Gerçek Ürün Fotoğrafları)
- Mevcut Greetz tarzı hızlı ve erişilebilir e-ticaret iskeleti korunmalı (Instagram/TikTok mobil trafiği için dönüşüm açısından çok güçlü).
- Ancak fiziksel kartlar romantik ve butik-lüks bir his veriyor. Gerçek gün ışığı ürün fotoğrafları hazırlandığında `ProductCard` ve `HeroCarousel` içindeki SVG illüstrasyonların `next/image` ile değiştirilmesi güven ve dönüşümü ciddi artıracaktır (`CLAUDE.md §7` ile uyumlu).

### C. Canlı Önizleme Editöründe Çok Dilli Şablonlar (Adım 4 İçin)
- Hollanda'daki Türk/uluslararası çiftler sıklıkla karışık dil kullanıyor (örn. İngilizce başlık `"THE ENGAGEMENT OF"` + Türkçe metin + Hollanda adresi).
- Adım 4'teki `/[categorie]/[model]` canlı önizleme sayfasında:
  - Tek tıkla seçilebilen **NL / TR / EN hazır davet metni şablonları** eklenmeli.
  - Kart üzerindeki kaligrafi/serif fontların Türkçe karakterleri (`ğ, ş, ı, İ, ö, ü, ç, â`) eksiksiz desteklemesi (`latin-ext`) şart koşulmalı.

### D. WhatsApp'a Otomatik Dolu Sipariş/Teklif Mesajı
- Gerçek WhatsApp numarası (`src/data/site.ts`) girildiğinde, WhatsApp butonunun boş sohbet yerine hesaplayıcıdaki seçimi (`model`, `adet`, seçili eklentiler, tahmini toplam) `https://wa.me/<nummer>?text=...` parametresiyle önceden doldurması mobilde hızlı dönüşüm sağlar.
- Özellikle `600+` adet özel fiyat notundaki WhatsApp yönlendirmesi için de aynı mekanizma kullanılabilir.

### E. Deneme Paketi (`Proefpakket`)
- Tekil proefdruk yanında, kararsız düğün/nişan müşterileri için **"3 farklı model + kağıt ve kurdele renk kartelası"** içeren bir `Proefpakket` seçeneği değerlendirilebilir.

---

## 3. Claude Code İçin Sıradaki Adımlar

1. **Sahibinden alınacak yer tutucular (`CLAUDE.md §7`):**
   - Marka adı (`[merk]`), gerçek kademe + proefdruk fiyatları (`[prijs]`), teslimat süresi (`[X–Y] werkdagen`), WhatsApp numarası ve e-posta adresi (`[adres]`).
   - Yukarıdaki 2. bölümdeki fikirlerden hangilerinin (özellikle `geschept papier` stili ve davetiyede `satijnen lint` eklentisi) onaylandığı netleştirilmeli.
2. ~~**Adım 3 (`PROMPTS.md`)**~~ → tamamlandı, bkz. bölüm 4.
3. ~~**Adım 4 (`PROMPTS.md`)**~~ → tamamlandı, bkz. bölüm 5 (Claude kontrolüne hazır).
4. **Adım 5 (`PROMPTS.md`):** `/winkelmand` sayfası ve test modunda Mollie (iDEAL) checkout akışı + `/bedankt`.

---

## 4. Faz 0 + Adım 3 (Claude, tamamlandı)

**Route'lar** (`src/lib/routes.ts`, hepsi statik üretiliyor):
- `/trouwkaarten`, `/verlovingskaarten`, `/kina-uitnodigingen`, `/verjaardagsuitnodigingen`, `/vrijgezellenfeest-uitnodigingen`, `/save-the-date`, `/tafelkaartjes`, `/programma-menukaarten`, `/sets`, `/alle-modellen`.
- Gruplar: `/alle-modellen?groep=bruiloft-verloving | kina-vrijgezellen | uitnodigingen | tafel-programma`. "Verjaardag" satırının "Bekijk alles" linki doğrudan `/verjaardagsuitnodigingen`'e gider. Gruplar ileride kendi route'larına kolayca taşınabilir.
- Query: `?stijl=goudfolie|acetaat|lakzegel|geschept-papier|minimalistisch`, `&sort=prijs-op|prijs-af`. Canonical her zaman query'siz.
- `/zoeken?q=…` (gelegenheid/stijl/sıralama ile birleşebilir) ve `/favorieten`: `noindex`, sitemap'te yok.
- Bilinmeyen slug → Hollandaca 404 sayfası.

**Davranış:**
- Ana sayfa bölümleri artık sadece `/`'da. Her ürün listesinin altında planner, hesaplayıcı, USP, SSS ve editoryal bloklar var.
- Arama: ilk harf `/zoeken`'e götürür. Yazarken sonuçlar anında güncellenir, URL 300 ms gecikmeyle takip eder. × butonu aramanın başladığı sayfaya döner.
- Planner / Prijs berekenen / FAQ linkleri: bölüm sayfadaysa oraya kayar, yoksa (ör. 404) `/#bolum`'e gider.
- Mobil menü: "Populair" grubu altında Sets ve Alle modellen.

**SEO:**
- Sayfa başına Hollandaca title/description (`nl.ts → seo`), canonical, Open Graph + Twitter.
- Kategori başına OG görseli (`next/og`, Fredoka fontu `src/assets/fonts`, OFL).
- `sitemap.xml`, `robots.txt`, favicon (`app/icon.svg`).
- JSON-LD:
  - Ana sayfa: Organization + WebSite + SearchAction.
  - Kategori sayfaları: CollectionPage + ItemList(Product + AggregateOffer) + BreadcrumbList.
  - **Not:** AggregateOffer örnek fiyatları içeriyor; canlıya çıkmadan gerçek fiyatlar girilmeli.
- Kategori sayfalarında H1 artık SEO adı ("Bruiloft" yerine "Trouwkaarten"); geri almak için `seo.categories.*.h1`.
- Alan adı yer tutucusu: `NEXT_PUBLIC_SITE_URL` (`.env.example`), varsayılan `https://merk.example`.

**Dönüşüm (fikir D):** WhatsApp butonu ve footer linki, ziyaretçi hesaplayıcıda bir şey seçtiyse model, adet, eklentiler (kurdele rengi dahil), indirim kodu ve toplamı önceden doldurur; seçmediyse genel bir mesaj gönderir. 600+ notundaki "Vraag via WhatsApp…" artık link (özel fiyat mesajı).

**Veri:**
- Ürünlerde `slug` alanı var (kategori içinde benzersiz, test ediliyor).
- Opsiyonel `image` alanı: dolu ise `ProductCard` SVG yerine `next/image` gösterir.
- Arama eş anlamlıları: `nl.ts → searchKeywords` ("huwelijk", "henna", "katoenpapier", "naamkaartje"…).

**Ölçüm** (`next start`, Lighthouse mobil, /trouwkaarten): Performance 97, Accessibility 100, Best Practices 100, SEO 100.

---

## 5. Yeni Stil + Eklenti + Adım 4 (Antigravity, tamamlandı — Claude kontrolüne hazır)

**Yeni Stil & Eklenti (Fikir A):**
- **`cotton` (`Geschept papier` / `El Yapımı Pamuk Kağıt`):** `StyleId`, `STYLE_SLUGS` (`?stijl=geschept-papier`), `STYLE_ACCENT`, `searchKeywords` ve `CardArt` (yırtık kenarlı pamuk kart + çikolata kahve saten fiyonk illüstrasyonu) eklendi.
- **Yeni modeller (`src/data/products.ts`):** `Nora` seti (`nora` Verloving, `nora-mk` Tafelkaartjes, `nora-pr` Programma & menu) ve `Dila` (`dila` Bruiloft).
- **Davetiyelerde `ribbon` (`Satijnen lint` / `Saten kurdele`) + renk seçici:** `PRICE_TYPES.invite.addons`'a `ribbon` eklendi (`ADDON_PRICES.ribbon = 30` örnek fiyat). `AddonList` içinde kurdele seçildiğinde 5 renk (`Chocoladebruin`, `Crème`, `Bordeaux`, `Smaragdgroen`, `Donkerblauw`) seçilebiliyor; seçilen renk `useCalculator`, `CartDrawer` ve WhatsApp teklif mesajına aktarılıyor.

**Adım 4 — Ürün Sayfası ve Canlı Önizleme (`/[categorie]/[slug]`):**
- **Statik route:** `src/app/[categorie]/[slug]/page.tsx` (`generateStaticParams` ile 24 ürün sayfası statik üretiliyor, `dynamicParams = false`, ürün bazlı Hollandaca metadata + canonical + `Product` & `BreadcrumbList` JSON-LD + `sitemap.xml` entegrasyonu).
- **Kart bağlantıları:** `ProductCard` artık doğrudan `/[categorie]/[slug]` ürün sayfasına gider.
- **Canlı kart önizlemesi (`src/components/product/CardLivePreview.tsx`):**
  - **Voorkant / Achterkant / Envelop** sekmeleri.
  - `Cormorant Garamond` (serif) + `Great Vibes` (kaligrafi) fontları `latin-ext` ile `layout.tsx`'e eklendi (NL ve TR karakterleri `ğ, ş, ı, İ, ö, ü, ç, â` tam destekli, `lang={templateLang}` ile Türkçe büyük harf `İ` doğru işleniyor).
  - Stil bazlı yüzeyler (`cotton` yırtık kenarlı pamuk kağıt, `foil` altın çerçeve, `acetate` buzlu şeffaf kart, `seal` kabartmalı balmumu mühür, `kina` bordo & altın).
  - **Envelop** sekmesinde seçili eklentiler canlı görünür: `Satijnen lint` (seçili renkte saten kurdele fiyonk), `Lakzegel` (monogramlı mühür), `Naametiket` (adres/isim etiketi).
- **Editör ve çok dilli şablonlar (`src/components/product/ProductEditor.tsx`, `src/data/cardTemplates.ts`):**
  - Tek tıkla **Nederlands / Türkçe / English** hazır davet metni şablonları (`Nora` TR şablonu fiziksel nişan kartı örneğinden esinlenmiştir).
  - Canlı metin alanları, adet slider + kademe tablosu (`TierTable`) + eklentiler (`AddonList`), anlık fiyat özeti, `In winkelmand` (kişiselleştirme metni + kurdele rengini `CartPackage` içine kaydeder) ve `Proefdruk bestellen` butonları + WhatsApp linki.
  - Alt bölümde **"Bijpassend in deze set"** (set parçaları yoksa "Vergelijkbare modellen") sırası.
  - Mobilde önizleme üstte, form altta, altta sabit toplam fiyat + sepet rozeti + `In winkelmand` çubuğu.

**Doğrulama:** `npm run lint`, `npm run typecheck`, `npm test` (46/46 test), `npm run build` (54/54 statik sayfa) ve canlı üretim tarayıcı testi (`1440px` + `390px`) hatasız geçti.

