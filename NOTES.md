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
4. **SEO:** bkz. bölüm 8 ve `SEO_PLAN.md` (landing route kararı ve ürün–terim soruları sahipte).
5. ~~**Adım 5 (`PROMPTS.md`):** `/winkelmand` sayfası ve test modunda Mollie (iDEAL) checkout akışı + `/bedankt`.~~ → tamamlandı, bkz. bölüm 9 (Claude kontrolüne hazır).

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
  - `Cormorant Garamond` (serif) + `Great Vibes` (kaligrafi) fontları eklendi (§6: artık sadece ürün sayfasında yükleniyor, `src/components/product/cardFonts.ts`) (NL ve TR karakterleri `ğ, ş, ı, İ, ö, ü, ç, â` tam destekli, `lang={templateLang}` ile Türkçe büyük harf `İ` doğru işleniyor).
  - Stil bazlı yüzeyler (`cotton` yırtık kenarlı pamuk kağıt, `foil` altın çerçeve, `acetate` buzlu şeffaf kart, `seal` kabartmalı balmumu mühür, `kina` bordo & altın).
  - **Envelop** sekmesinde seçili eklentiler canlı görünür: `Satijnen lint` (seçili renkte saten kurdele fiyonk), `Lakzegel` (monogramlı mühür), `Naametiket` (adres/isim etiketi).
- **Editör ve çok dilli şablonlar (`src/components/product/ProductEditor.tsx`, `src/data/cardTemplates.ts`):**
  - Tek tıkla **Nederlands / Türkçe / English** hazır davet metni şablonları (`Nora` TR şablonu fiziksel nişan kartı örneğinden esinlenmiştir).
  - Canlı metin alanları, adet slider + kademe tablosu (`TierTable`) + eklentiler (`AddonList`), anlık fiyat özeti, `In winkelmand` (kişiselleştirme metni + kurdele rengini `CartPackage` içine kaydeder) ve `Proefdruk bestellen` butonları + WhatsApp linki.
  - Alt bölümde **"Bijpassend in deze set"** (set parçaları yoksa "Vergelijkbare modellen") sırası.
  - Mobilde önizleme üstte, form altta, altta sabit toplam fiyat + sepet rozeti + `In winkelmand` çubuğu.

**Doğrulama:** `npm run lint`, `npm run typecheck`, `npm test` (46/46 test), `npm run build` (54/54 statik sayfa) ve canlı üretim tarayıcı testi (`1440px` + `390px`) hatasız geçti.

---

## 6. Adım 4 incelemesi (Claude, tamamlandı)

Kod kalitesi, mobil, SEO ve erişilebilirlik açısından 9a3896d gözden geçirildi. Düzeltilenler:

**Performans**
- Kart fontları (Cormorant Garamond, Great Vibes) root layout'tan çıkarıldı → `src/components/product/cardFonts.ts`, sadece ürün sayfasının `<main>`'inde (`.card-fonts`). Ana sayfa artık 10 yerine 4 font preload ediyor.
- Kart fontlarında sadece `latin` preload ediliyor; `latin-ext` (ğ, ş, ı, İ) CSS'te kalıyor ve gerektiğinde iniyor (unicode-range).

**SEO**
- Her ürüne kendi OG görseli: `src/app/[categorie]/[slug]/opengraph-image.tsx` (model adı + kategori · stil, ürünün pastel rengi). `PASTEL_HEX` artık `OgImage.tsx`'te ortak.

**Erişilebilirlik**
- `ProductCard`: görsel ve isim aynı adrese giden iki link idi → görsel linki `aria-hidden` + `tabIndex={-1}` (klavyede tek durak, ekran okuyucuda tek link).
- `CardLivePreview` sekmeleri tam ARIA tabs deseni: `aria-controls`, `tabpanel` + `aria-labelledby`, ok tuşları / Home / End, roving tabIndex.
- Kurdele renkleri: `fieldset` + `legend` içinde gerçek radio input'lar (ok tuşlarıyla gezilebilir, odak halkası görünür).
- `aria-live` artık sadece "Totaal" satırında (eskiden tüm özet kutusu her değişiklikte baştan okunuyordu).
- Ürün sayfası metin alanlarına `maxLength` (isimler 60, üst satır 60, tarih 40, saat 30, mekân 80, not 200).

**Kod kalitesi (tekrar eden kod ortak bileşenlere)**
- `pricing/QtyPicker.tsx`: adet slider + hızlı butonlar + min/600+ notu (hesaplayıcı ve ürün sayfası; `compact` prop'u).
- `pricing/QuoteLines.tsx`: birim fiyat, satırlar, korting, totaal, besparing (`QuoteSummary` ve ürün sayfası; `size` prop'u).
- `layout/MobileBar.tsx`: isteğe bağlı `current` (ürün + teklif) ve `cta`; ürün sayfasındaki kopya çubuk kaldırıldı.

**Ölçüm** (`next start`, Lighthouse mobil): /verlovingskaarten/nora Performance 93 (önce 86), Accessibility 100, Best Practices 100, SEO 100. Ana sayfa 94 / 100 / 100 / 100. lint, typecheck, 46/46 test, build ve 22 adımlı tarayıcı testi temiz.

**⚠️ Sahibine sorulacak (yasal):** Ücretli eklentiler önceden işaretli geliyor: `env: true` (tasarımdan) ve geschept papier'de satijnen lint otomatik açılıyor. AB tüketici hukuku (CRD md. 22) ödeme sırasında önceden işaretli ücretli ekstraya izin vermiyor; aksi halde müşteri ücreti geri isteyebilir. Öneri: hesaplayıcıda öneri olarak kalabilir, ama Adım 5'te sepet/checkout'ta açıkça onaylanmalı (ya da hepsi varsayılan kapalı). Karar sahibinin.

---

## 7. Adım 5 planı: /winkelmand + Mollie iDEAL (test modu)

1. **Sipariş modeli** (`src/data/order.ts`, `lib/order.ts`): sepet → `OrderDraft` (numuneler, paket, kişiselleştirme, kurdele rengi, promo). Fiyatlar sunucuda `lib/price.ts` ile **yeniden hesaplanır**; istemciden gelen tutara güvenilmez. Unit test.
2. **`/winkelmand`** (noindex): satırlar, adet/eklenti düzenleme, kortingscode alanı (`WELKOM10`, numunelerde geçersiz), ücretli eklentiler açıkça onaylı (önceden işaretli değil), toplam + KDV notu.
3. **`/afrekenen`**: ad, e-posta, telefon; NL adres: postcode (`1234 AB`) + huisnummer (+ toevoeging), straat/plaats. Doğrulama sunucuda (zod). Koşullar onay kutusu (işaretsiz).
4. **Mollie**: `@mollie/api-client`, Route Handler `POST /api/checkout` → ödeme oluştur (`method: ideal`, tutar `"12.30"` string), `redirectUrl` → `/bedankt?order=…`, `webhookUrl` → `/api/mollie/webhook`. Anahtar sadece `MOLLIE_API_KEY` (`.env.local`, `test_…`); kodda/commit'te asla yok, `.env.example`'da boş yer tutucu.
5. **Webhook**: Mollie sadece `id` gönderir → ödeme API'den tekrar çekilir, durum (`paid/failed/canceled/expired`) siparişe yazılır; idempotent.
6. **Saklama**: başlangıç için SQLite (`better-sqlite3`) ya da JSON dosyası; ileride gerçek DB. Kişisel veri sadece gerekeni (AVG).
7. **`/bedankt`**: durum sayfası (ödendi / bekliyor / başarısız → tekrar dene), sepet temizlenir.
8. **Test**: Mollie test modunda ödeme ekranından durum seçilir; webhook yerelde `ngrok` vb. olmadan çalışmaz → yerelde "durumu yokla" yedeği. Playwright ile sepet → checkout formu.

Sahibinden gerekenler: Mollie hesabı + test anahtarı (kendisi `.env.local`'a ekler), KvK/BTW, teslimat süresi, numune fiyatı, algemene voorwaarden ve privacyverklaring metinleri, ücretli eklentiler kararı.

---

## 8. SEO araştırması + teknik SEO denetimi (Claude, 4 Aralık 2026)

Ayrıntılar, anahtar kelime haritası ve gerekçeler: **[SEO_PLAN.md](SEO_PLAN.md)**. Hacim/KD rakamı uydurulmadı; rekabet tahmini NL arama sonuçlarındaki rakip yapısına göre, Semrush CSV'si ile doğrulanacak (SEO_PLAN §8'deki liste).

**Bulgular (özet):**
- En net boşluk: `henna avond uitnodiging` / `kina uitnodigingen` (SERP'te Pinterest/Etsy, ticari NL sayfası yok) ve `turkse / tweetalige trouwkaarten` (büyükler genel "islamitische trouwkaarten" sayfasıyla; davetsy.nl dijital iki dilli rakip).
- `trouwkaarten` head term'i yüksek rekabet (Blijkaartje, Koningkaart, Kaartje2go, Greetz, Vistaprint, butik stüdyolar).
- Teknik: ana sayfa H1'i dönen slayt başlığıydı; 10 katalog sayfası neredeyse aynı içerikteydi; SSS'nin kapalı cevapları HTML'de yoktu; ürün title'ları zayıftı.

**Uygulananlar (tasarım değişmedi, sadece yeni intro paneli eklendi):**
- `nl.ts → seo`: yeni title/description'lar, `Kına- & henna-avond uitnodigingen` ve `Tafelkaartjes & naamkaartjes` H1'leri, her kategoriye intro + 3 özel SSS, ana sayfa için sabit `homeH1`, ürün title'ı `Ayla – Trouwkaart met goudfolie`.
- `nl.ts → searchKeywords`: acryl, kalkpapier, transparante, naamkaartjes, menukaart, henna-avond, strik/lint, handgeschept, tweetalig… + `stopWords` ("trouwkaart met lint" artık bulunuyor).
- `CatalogIntro` (ürün ızgarasının altında, mevcut `bg-soft2` panel stili), kategoriye özel SSS (`LowerSections`/`Faq` prop'ları), FAQPage JSON-LD (yer tutucu içeren cevaplar hariç), CollectionPage `@id`/`isPartOf`.
- `Faq`: tüm cevaplar HTML'de (`hidden`). Ana sayfa: `sr-only` H1, slayt başlığı H2 (aynı görünüm).
- `tr.ts` aynı yapıya getirildi. Testler eklendi (toplam 54 test).

**Landing route'lar (sahip kararı: dördü de şimdi):** `/turkse-trouwkaarten` (10 model), `/trouwkaarten-geschept-papier` (4), `/trouwkaarten-met-lakzegel` (3), `/transparante-trouwkaarten` (3). Config `src/data/landings.ts`; her birinde kendi title/H1/intro/3 SSS, FAQPage + 3 seviyeli BreadcrumbList, sitemap ve OG görseli. İç link: footer ("Turkse trouwkaarten"), düğün günüyle ilgili katalog sayfalarında intro altındaki "Populair" satırı, stil landing'lerinde stil pill'leri. Stil landing'leri az modelli (ince içerik riski bilinçli kabul edildi, SEO_PLAN §4).

**Sahip onayı (4 Aralık 2026):**
- Transparan kart **acetaat** (acryl değil) → "acryl" hiçbir title/H1'de yok.
- **İki dilli (NL + TR) aynı kartta baskı:** Onaylandı (**Evet**).
- **Ücretli eklentiler (AB CRD md. 22):** Varsayılan olarak kapalı hale getirildi (`useCalculator` başlangıç `addons: {}`, `ProductEditor` `cotton` ürünlerinde kurdeleyi otomatik işaretlemiyor).

**Hâlâ açık (SEO_PLAN §5):**
1. Kağıt gerçekten el yapımı (`handgeschept`) mı, yoksa "look" mu? (Sahibi arkadaşından teyit bekliyor.)
2. Product JSON-LD için gerçek ürün fotoğrafı (`image`) ve Organization için logo/iletişim/KvK/BTW/teslimat süresi/numune fiyatı (`SAMPLE_PRICE`).

**Doğrulama:** `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` (86/86 statik sayfa, landing ve ürün OG görselleri dahil) temiz. Not: bu sandbox Google Fonts'a erişemediği için build `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` ile çalıştırıldı; normal ortamda ek ayar gerekmez.

---

## 9. Adım 5: `/winkelmand` + Mollie iDEAL Test Modu + `/bedankt` (Antigravity, tamamlandı — Claude kontrolüne hazır)

**Yasal düzeltme (AB CRD md. 22):**
- `src/store/calculator.ts` başlangıç `addons` değeri `{ env: true }` → `{}` yapıldı.
- `src/components/product/ProductEditor.tsx` içinde `cotton` ürünlerinde `ribbon: true` otomatik işaretlemesi kaldırıldı. Müşteri tüm ücretli ekstraları kendisi seçiyor.

**Yeni sayfalar (`noindex, follow`, sitemap'te yok):**
- **`/winkelmand`** (`src/app/winkelmand/page.tsx` + `src/components/checkout/CheckoutView.tsx`, `dynamic = "force-dynamic"`):
  - Sepet satırları (paket adet hızlı çipleriyle değiştirilebilir, seçili eklentiler + kurdele rengi + kart metni görünür, numuneler tek tek çıkarılabilir).
  - Kortingscode alanı (`WELKOM10`, Enter tuşuyla da uygulanır, sadece pakete uygulanır, proefdruk'ta geçersiz).
  - Hollanda teslimat adresi formu: `postcode` (`7031ew` → `7031 EW`), sayısal `huisnummer` (+ opsiyonel `toevoeging`), `straat`, `plaats`, `e-mail`, `telefoon` (opsiyonel), sipariş notu ve varsayılan işaretsiz koşullar onay kutusu.
  - Yapışkan (sticky) özet + iDEAL (Mollie test modu) rozeti ve ödeme başlatma.
  - `CartDrawer` içindeki `"Bestelling afronden"` butonu artık `/winkelmand` linkine gider.
- **`/bedankt`** (`src/app/bedankt/page.tsx` + `src/components/checkout/ThankYouView.tsx`):
  - `?order=<id>&t=<token>` ile siparişi sunucudan güvenle çeker.
  - `paid` durumunda sepeti temizler (`useCart.clearCart()`), sipariş numarasını (`KJ-YYYY-XXXX`), teslimat adresini ve özeti gösterir.
  - `failed` / `canceled` / `expired` durumunda sepeti korur ve `/winkelmand` tekrar dene linki sunar.
  - `pending` durumunda `"Status vernieuwen"` butonu sunar.

**Sunucu tarafı fiyatlama, Mollie REST v2 (test modu) ve saklama:**
- `src/lib/order.ts`: saf tipler, NL postcode/adres doğrulama, `calculateOrderPricing` (tutarlar sunucuda `PRODUCTS` + `PRICE_TYPES` üzerinden sıfırdan hesaplanır; istemci tutarına asla güvenilmez).
- `src/lib/orderStore.ts`: `data/orders.json` (`.gitignore`'a eklendi) üzerinde atomik geçici dosya + rename yazımı ve seri yazma kuyruğu. Her siparişe 16 byte rastgele `statusToken` atanır.
- `src/lib/mollie.ts`: ek bağımlılık olmadan resmi Mollie v2 REST API istemcisi (`method: "ideal"`). Sadece `test_` önekli `MOLLIE_API_KEY` kabul eder (`.env.local` içinden okunur, `.env.example`'da yer tutucu var). `localhost` üzerinde `webhookUrl` gönderilmez, `/api/orders/[id]` GET çağrısı durumu doğrudan Mollie API'den yoklar.
- **API Route'ları:**
  - `POST /api/checkout`: doğrulama + sunucu fiyat hesaplama + sipariş kaydı + Mollie Test API ödemesi. `MOLLIE_API_KEY` tanımlı değilse `local-test` moduna geçer ve `/bedankt` sayfasında `Betaald / Mislukt / Geannuleerd` yerel test simülasyonu sunar.
  - `POST /api/mollie/webhook`: Mollie'den gelen `id` ile ödemeyi API'den tekrar çeker, idempotent olarak durumu günceller.
  - `GET / POST /api/orders/[id]`: timing-safe `statusToken` doğrulamasıyla durum döner (POST simülasyonu yalnızca `mode === "local-test"` siparişlerde çalışır).
- `src/i18n/checkout.ts`: checkout metinleri `nl.ts`'den ayrı tutuldu; ana sayfa istemci paketi büyümedi.

**Sahibinin Mollie test anahtarını eklemesi için:**
- Proje köküne `.env.local` oluşturup `MOLLIE_API_KEY=test_...` eklemek yeterli; kodda değişiklik gerekmez.
- Not: `SAMPLE_PRICE` şu an `null` olduğu için sadece proefdruk içeren sepette gerçek Mollie ödemesi başlatılamaz (sunucu açıklayıcı 400 hatası döner); paket + proefdruk veya yerel test modunda tam akış çalışır.

**Sıradaki adım (Adım 6):** AVG/GDPR çerez bilgilendirmesi + `/algemene-voorwaarden`, `/privacy`, `/retour` yasal yer tutucu sayfaları.

