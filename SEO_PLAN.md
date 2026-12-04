# SEO Planı — NL davetiye & kutlama kartları

> Durum: 4 Aralık 2026. Pazar: önce Hollanda (NL), sonra BE / DE / TR.
> Bu dosya anahtar kelime haritasını, teknik SEO denetimini, uygulananları ve **sahibin kararını bekleyen** konuları içerir.

---

## 0. Yöntem ve sınırlar

- **Hacim ve KD % rakamı yok.** Bu dosyada hiçbir arama hacmi ya da Semrush KD değeri uydurulmadı. Bu rakamlar Semrush CSV'si geldiğinde §8'deki listeyle doğrulanacak.
- **Rekabet seviyesi (Düşük / Orta / Yüksek)** şu gözleme dayanan bir tahmin: 4 Aralık 2026'da Hollanda konumlu arama sonuçlarında (ilk 8–10 sonuç) kimin çıktığı:
  - **Yüksek:** büyük kart platformları (Kaartje2go, Greetz, Blijkaartje, Koningkaart, Vistaprint, Tadaaz…) bu terim için **özel kategori sayfasıyla** üst sıralarda.
  - **Orta:** üst sıralar butik stüdyoların (Studio Dijs, Studio Marjolein, Madeformoments, Stijlvolle Trouwkaarten, Zojoann, Lindesigned…) özel sayfaları.
  - **Düşük:** üst sıralar Etsy / Pinterest / Instagram / Zazzle / bloglar ya da konuyla zayıf eşleşen sayfalar; bu terime **özel, Hollandaca, basılı ürün satan bir sayfa yok** ya da çok az.
- **Arama niyeti:** *Ticari* = satın almaya yakın ("… bestellen", ürün + stil). *Bilgilendirici* = soru / fikir ("wat zet je op…", "wanneer versturen…").

### SERP gözlemleri (özet)

| Terim | Üst sıralarda görülen | Not |
|---|---|---|
| `trouwkaarten bestellen` | Blijkaartje, Koningkaart, Studio Marjolein, Vistaprint, Stijlvolle Trouwkaarten, Zojoann, trouwen.nl, Greetz, Mycards, Studio Dijs | Head term; neredeyse herkes "proefdruk €1 / gratis" vaat ediyor. |
| `kina uitnodigingen bestellen` | Etsy (2×), Instagram, Almanca bir mağaza, Etsy BE, poster mağazası, Vistaprint genel | **Özel NL basılı kına sayfası yok.** |
| `henna avond uitnodiging` | Pinterest (6×), Zazzle BE | **Ticari NL sayfası yok.** En net boşluk. |
| `turkse trouwkaarten` | Trouwkaartenwinkel, Kaartje2go, Tadaaz, Blijkaartje (hepsi "islamitische trouwkaarten" sayfası), Etsy, PixelID, Mycards, **davetsy.nl** (dijital, iki dilli NL–TR davetiye) | Büyükler genel "islamitisch" sayfasıyla geliyor; **basılı + iki dilli** odaklı sayfa yok. davetsy dijital rakip. |
| `trouwkaarten geschept papier` | Çoğu "handgeschept **look**" DIY kart (Lindesigned, Zojoann, Madeformoments, Studio Marjolein, Stijlvolle), Letterpress.nl, Printpeppermint (gerçek handgeschept) | Gerçek el yapımı kağıt + kurdele kombinasyonu az. |
| `trouwkaarten met lakzegel` | Stijlvolle Trouwkaarten, Koningkaart, Concetta Cordaro, Studio Dijs, Blijkaartje, Studio Marjolein, Madeformoments, Zojoann | Butikler özel sayfa açmış. |
| `acryl trouwkaarten` | Madeformoments, Lindesigned, Tadaaz, Lillybird, Blijkaartje (2×), Studio Marjolein, Lab1823 | Çok sayıda özel kategori sayfası. |
| `trouwkaarten kalkpapier` | Studio Dijs, Concetta Cordaro, Studio Marjolein, Mycards, Liefleukeneigen, Stijlvolle | Butik sayfaları. |
| `naamkaartjes bruiloft bestellen` | Madeformoments, Stijlvolle, Lindesigned, Zojoann, Partywinkel, Etsy, Pinterest, Feestkleding | Karışık; parti mağazaları da var. |
| `menukaart bruiloft / dagprogramma` | Blijkaartje, Zojoann, Studio Marjolein, Madeformoments, Fientje & Co, Stijlvolle, Studio Dijs | Butik sayfaları. |
| `uitnodiging vrijgezellenfeest bestellen` | Etsy (5×, çoğu dijital şablon), Zazzle (2×), Pixartprinting | Basılı odaklı NL sayfası zayıf; ama hacim/değer düşük olabilir. |

---

## 1. Anahtar kelime ve sayfa haritası

Hedef URL'ler `src/lib/routes.ts` içinde. 🆕 = bu oturumda açılan landing sayfası (§4).

### 1.1 Trouwkaarten (head + long-tail)
| | |
|---|---|
| Ana hedef | `trouwkaarten` / `trouwkaarten bestellen` |
| Long-tail | `trouwkaart bestellen`, `luxe trouwkaarten`, `trouwkaarten met proefdruk`, `huwelijksuitnodiging`, `trouwuitnodiging`, `uitnodiging bruiloft`, `trouwkaarten goudfolie`, `trouwkaart tekst`, `wanneer trouwkaarten versturen` (bilg.) |
| Niyet | Ticari (head); son ikisi bilgilendirici |
| Rekabet | **Yüksek** |
| Hedef URL | `/trouwkaarten` |
| Not | Kısa vadede head term'de üst sıra gerçekçi değil; long-tail ve niş kümeler (aşağıda) bu sayfaya iç link ve otorite taşır. |

### 1.2 Geschept papier / handgeschept papier + lint / strik
| | |
|---|---|
| Ana hedef | `trouwkaarten geschept papier` / `trouwkaarten handgeschept papier` |
| Long-tail | `trouwkaart handgeschept papier met lint`, `trouwkaart met strik`, `trouwkaart met satijnen lint`, `trouwkaart scheprand`, `verlovingskaart handgeschept papier`, `katoenpapier trouwkaart` |
| Niyet | Ticari |
| Rekabet | **Orta** (head) · **Düşük** (`… met lint`, `… met strik`, `scheprand`) |
| Hedef URL | 🆕 `/trouwkaarten-geschept-papier` (+ `/trouwkaarten`, `/verlovingskaarten`) |
| Not | Rakiplerin çoğu "handgeschept **look**" (kendin yırt). Gerçek el yapımı kağıt + saten kurdele bir farklılaştırıcı — ama **ürün gerçekten el yapımı mı, yoksa görünüm mü, sahip doğrulamalı** (§5). |

### 1.3 Lakzegel
| | |
|---|---|
| Ana hedef | `trouwkaarten met lakzegel` |
| Long-tail | `trouwkaart lakzegel`, `uitnodiging met lakzegel`, `waxzegel trouwkaart`, `envelop met lakzegel` |
| Niyet | Ticari |
| Rekabet | **Orta** |
| Hedef URL | 🆕 `/trouwkaarten-met-lakzegel` (+ `/trouwkaarten`, ürün `/trouwkaarten/mina`) |

### 1.4 Acryl / kalkpapier / transparante trouwkaarten
| | |
|---|---|
| Ana hedef | `transparante trouwkaarten` |
| Long-tail | `doorzichtige trouwkaart`, `trouwkaart acetaat`, `trouwkaarten kalkpapier` (→ vellum), `acryl trouwkaarten` / `plexiglas trouwkaart` (**bkz. not**) |
| Niyet | Ticari |
| Rekabet | **Orta** (transparant, kalkpapier) · **Orta–Yüksek** (acryl) |
| Hedef URL | 🆕 `/transparante-trouwkaarten` (Lune seti), `/programma-menukaarten` (vellum omslag) |
| Not | **Sahip onayladı: malzeme acetaat (ince, esnek), acryl değil.** Rakiplerin acryl kartları 2 mm sert plaka. "acryl" title/description/H1'de kullanılmaz; sadece site içi arama eş anlamlısı ve landing SSS'sinde "acetaat vs acryl" açıklaması olarak geçer. "Kalkpapier" = bizdeki *vellum omslag* (şu an yalnızca programma/menu tipinde). |

### 1.5 Verlovingskaarten
| | |
|---|---|
| Ana hedef | `verlovingskaarten` / `verlovingskaart bestellen` |
| Long-tail | `uitnodiging verloving`, `verlovingsfeest uitnodiging`, `nişan uitnodiging`, `nişan davetiyesi`, `wat zet je op een verlovingskaart` (bilg.) |
| Niyet | Ticari (+1 bilg.) |
| Rekabet | **Orta** (tahmin; SERP ayrıca kontrol edilmedi) · `nişan` varyasyonları **Düşük** |
| Hedef URL | `/verlovingskaarten` |

### 1.6 Kına / henna-avond & Turkse / tweetalige trouwkaarten
| | |
|---|---|
| Ana hedef | `kına uitnodigingen` / `henna avond uitnodiging` ; `turkse trouwkaarten` / `tweetalige trouwkaarten` |
| Long-tail | `kina uitnodiging` (ı'sız yazım), `hennafeest uitnodiging`, `kına gecesi davetiye`, `kina davetiyesi nederland`, `turkse trouwkaart nederlands`, `trouwkaart turks en nederlands`, `düğün davetiyesi nederland`, `wat is een kına-avond` (bilg.) |
| Niyet | Ticari (+ bilg.) |
| Rekabet | **Düşük** (kına/henna) · **Düşük–Orta** (turkse/tweetalig) |
| Hedef URL | `/kina-uitnodigingen` (henna terimleriyle güçlendirildi) · 🆕 `/turkse-trouwkaarten` (düğün + nişan + kına, 10 model) |
| Not | Markanın asıl hedef kitlesi; en hızlı kazanım alanı. Editörde NL/TR/EN şablon + `latin-ext` font zaten var (gerçek bir USP). |

### 1.7 Save the date
| | |
|---|---|
| Ana hedef | `save the date kaarten` |
| Long-tail | `save the date kaart bruiloft`, `save the date bestellen`, `wanneer save the date versturen` (bilg.), `wat zet je op een save the date` (bilg.) |
| Niyet | Ticari + bilg. |
| Rekabet | **Yüksek** (tahmin; büyük platformların hepsinde kategori var) |
| Hedef URL | `/save-the-date` |

### 1.8 Tafelkaartjes / naamkaartjes bruiloft
| | |
|---|---|
| Ana hedef | `naamkaartjes bruiloft` / `tafelkaartjes bruiloft` |
| Long-tail | `plaatskaartjes bruiloft`, `naamkaartjes goudfolie`, `tafelkaartje met naam`, `kaartstandaard bruiloft` |
| Niyet | Ticari |
| Rekabet | **Orta** |
| Hedef URL | `/tafelkaartjes` (H1 "Tafelkaartjes & naamkaartjes") |

### 1.9 Menukaarten / dagprogramma
| | |
|---|---|
| Ana hedef | `menukaart bruiloft` / `dagprogramma bruiloft` |
| Long-tail | `dagprogramma kaart`, `programmakaart bruiloft`, `menukaart met lint`, `menukaart kalkpapier`, `wat zet je op een dagprogramma` (bilg.) |
| Niyet | Ticari + bilg. |
| Rekabet | **Orta** |
| Hedef URL | `/programma-menukaarten` |

### 1.10 Verjaardag (1 / 30 / 40 jaar)
| | |
|---|---|
| Ana hedef | `uitnodiging verjaardag` / `verjaardagsuitnodigingen` |
| Long-tail | `uitnodiging 30 jaar`, `uitnodiging 40 jaar`, `uitnodiging eerste verjaardag` / `uitnodiging 1 jaar`, `uitnodiging kinderfeest` |
| Niyet | Ticari |
| Rekabet | **Orta–Yüksek** (tahmin; Greetz / Kaartje2go / Hallmark güçlü) |
| Hedef URL | `/verjaardagsuitnodigingen` (ileride yaş başına alt sayfa düşünülebilir, ürün sayısı artınca) |

### 1.11 Vrijgezellenfeest
| | |
|---|---|
| Ana hedef | `uitnodiging vrijgezellenfeest` |
| Long-tail | `vrijgezellenfeest uitnodiging bestellen`, `uitnodiging meidenavond`, `bachelorette uitnodiging` |
| Niyet | Ticari (çoğunlukla dijital şablon arayışı) |
| Rekabet | **Düşük–Orta** |
| Hedef URL | `/vrijgezellenfeest-uitnodigingen` |
| Not | Düşük rekabet ama basılı 50+ adet için talep sınırlı olabilir; düşük öncelik. |

---

## 2. Hızlı kazanımlar (düşük rekabet, yüksek dönüşüm)

Öncelik sırasıyla:

1. **`henna avond uitnodiging` / `kina uitnodigingen` / `kına gecesi davetiye`** → `/kina-uitnodigingen`. SERP'te ticari NL sayfası yok (Pinterest/Etsy). ✅ Title, H1, description, intro ve SSS henna terimleriyle güncellendi.
2. **`turkse trouwkaarten` / `tweetalige trouwkaarten` / `trouwkaart turks en nederlands`** → ✅ 🆕 `/turkse-trouwkaarten` hub'ı (footer'dan site genelinde link).
3. **`trouwkaarten (hand)geschept papier met lint` / `trouwkaart met strik` / `scheprand`** → ✅ 🆕 `/trouwkaarten-geschept-papier` + `/trouwkaarten` metinleri + arama eş anlamlıları.
4. **`transparante trouwkaarten` / `trouwkaarten kalkpapier`** → ✅ 🆕 `/transparante-trouwkaarten` ve `/programma-menukaarten` (vellum). **`acryl` hedeflenmiyor (ürün acetaat).**
5. **`naamkaartjes bruiloft`, `menukaart bruiloft`, `dagprogramma bruiloft`** → mevcut kategori sayfaları; ✅ H1/title güncellendi.

---

## 3. Teknik SEO denetimi

| Kontrol | Durum | Not |
|---|---|---|
| Canonical | ✅ | Her sayfada query'siz canonical (`?stijl=`, `?sort=`, `?groep=` → temel URL). Ürün sayfaları kendi canonical'ı. |
| `noindex` | ✅ | `/zoeken`, `/favorieten` → `noindex, follow`, sitemap'te yok. robots.txt'de **engellenmiyor** (doğru: engellense noindex görülmez). |
| sitemap.xml | ✅ | Ana sayfa + 14 katalog (8 kategori, 4 landing, sets, alle-modellen) + 24 ürün = 39 URL. |
| robots.txt | ✅ | `Allow: /` + sitemap. Canlıda `NEXT_PUBLIC_SITE_URL` gerçek alan adı olmalı (şu an `merk.example`). |
| hreflang | ➖ (bilinçli) | Site tek dilli (NL). TR/BE/DE açılınca: ayrı URL öneki (`/tr`, `/nl-be`, `/de`), her sayfada `alternates.languages` + `x-default`; `html lang` ve `og:locale` dile göre. BE için ayrı içerik yoksa hreflang `nl` yeterli. |
| JSON-LD Organization + WebSite + SearchAction | ✅ | Ana sayfada. Eksik: `logo`, `contactPoint`, `sameAs` (marka/iletişim bilgisi gelince). |
| JSON-LD CollectionPage + ItemList + BreadcrumbList | ✅ | Kategori/set/tüm modeller. ✅ Yeni: `@id` ve `isPartOf → WebSite`. |
| JSON-LD Product | ⚠️ | `AggregateOffer` örnek fiyatlarla. **`image` yok** (Google uyarı verir; gerçek ürün fotoğrafı gelince ekle). Yorum/puan yok (uydurulmamalı). |
| JSON-LD FAQPage | ✅ yeni | Kategori sayfalarında o kategoriye özel 3 soru; ana sayfada genel sorular. `[X–Y]` gibi yer tutucu içeren cevaplar otomatik hariç. Not: Google 2023'ten beri FAQ rich result'ı çoğu site için göstermiyor; işaretleme yine de geçerli ve zararsız, asıl değer görünür SSS metni. |
| SSS metni HTML'de | ✅ düzeltildi | Önce sadece açık cevap DOM'daydı; şimdi tüm cevaplar `hidden` ile HTML'de. |
| H1 | ✅ düzeltildi | Ana sayfanın H1'i dönen slayt başlığıydı (her 7 sn'de değişiyor). Şimdi sabit, görünmez (`sr-only`) H1; slayt başlığı aynı görünümle H2. Kategori: SEO H1. Ürün: model adı. |
| H2 hiyerarşisi | ✅ | Kategori: H1 → intro H2 → bölüm H2'leri → SSS H3. Not: footer sütun başlıkları da H2 (zararsız, ileride `<p>` olabilir). |
| Title / description uzunluğu | ✅ | Title ≤ 60 karakter (+ " \| [merk]"), description ≤ 160; testle korunuyor. |
| Benzersiz kategori içeriği | ✅ yeni | Önce 10 katalog sayfasında H1 + ürün ızgarası dışında her şey aynıydı (aynı SSS + editoryal). Şimdi her sayfada kısa intro + kategoriye özel SSS. |
| Ürün sayfası title | ✅ düzeltildi | `Ayla – Trouwkaarten` → `Ayla – Trouwkaart met goudfolie` (stil long-tail'i). |
| İç linkler | ✅ | Header mega menü, footer, OccasionStrip, ürün kartları → kategori/ürün. Landing'ler: footer'da "Turkse trouwkaarten", düğün günüyle ilgili tüm katalog sayfalarında intro altında "Populair" link satırı, landing'de 3 seviyeli breadcrumb (Home › Trouwkaarten › …), stil landing'inde stil pill'leri diğer landing'lere gider. |
| OG görselleri | ✅ | Ana sayfa, kategori ve ürün başına `next/og` görseli. |
| Dil / karakter | ✅ | `lang="nl"`, `og:locale=nl_NL`, `latin-ext` fontlar. |
| Site içi arama | ✅ iyileşti | Vulwoorden ("met", "en", "voor"…) yok sayılıyor: "trouwkaart met lint" artık sonuç buluyor. Yeni NL eş anlamlılar (bkz. §6). |

---

## 4. Landing route'lar — **açıldı** (sahip kararı: "hepsi şimdi")

| URL | Hedef terimler | Ürünler | Breadcrumb |
|---|---|---|---|
| `/turkse-trouwkaarten` | turkse / tweetalige trouwkaarten, trouwkaart turks en nederlands, nişan, kına gecesi davetiye | düğün + nişan + kına (10) | Home › Trouwkaarten › Turkse & tweetalige trouwkaarten |
| `/trouwkaarten-geschept-papier` | trouwkaarten (hand)geschept papier, met lint / strik, scheprand | geschept papier, düğün günü kategorileri (4: Dila, Nora seti) | Home › Trouwkaarten › … |
| `/trouwkaarten-met-lakzegel` | trouwkaarten met lakzegel, waxzegel | lakzegel (3: Mina, Defne, Nar) | Home › Trouwkaarten › … |
| `/transparante-trouwkaarten` | transparante / doorzichtige trouwkaarten, acetaat | acetaat (3: Lune seti) | Home › Trouwkaarten › … |

"Düğün günü kategorileri" = trouwkaart, verloving, kına, save the date, tafelkaartjes, programma & menu (verjaardag ve vrijgezellenfeest hariç).

**Uygulama:**
- `src/data/landings.ts`: landing config (kategoriler, sabit stil, breadcrumb ebeveyni, OG rengi).
- `src/lib/routes.ts`: `LANDING_SLUGS`, `CatalogPage` → `{ kind: "landing" }`, `landingPath`, `styleLandingHref`; `CATALOG_SLUGS` üzerinden `generateStaticParams`, sitemap ve OG görseli otomatik.
- `src/lib/search.ts`: `landing:<id>` filtresi (`matchesFilter`, `getResultsTitle`).
- `src/lib/seo.ts`: landing title/H1/description/intro/SSS (`seo.landings`), FAQPage, 3 seviyeli `BreadcrumbList`, `getLandingLinks`.
- Canonical: her landing kendi URL'si. `/trouwkaarten?stijl=geschept-papier` gibi filtreler eskisi gibi `/trouwkaarten`'a canonical (filtre görünümü; sayfa statik kalsın diye query'ye göre canonical değiştirilmedi). Landing'in kendisi daha zengin içerikle bu terimleri hedefliyor.

**⚠️ Risk (bilinçli kabul edildi):** Stil landing'lerinde şu an 3–4 model var. Google bunları "ince" bulursa sıralama zayıf kalır ya da `/trouwkaarten` ile yarışabilir. Önlem: her landing'de benzersiz intro + 3 özel SSS var. Takip: Search Console'da 4–8 hafta sonra bu URL'lerin gösterim/tıklamasına bakın; her stile yeni model eklendikçe güçlenir (hedef ≥ 6). Gerekirse bir landing'i `noindex` yapmak tek satır.

---

## 5. Sahibe sorular (ürün–anahtar kelime uyumu)

1. **Geschept papier:** Kağıt gerçekten el yapımı (handgeschept, scheprand) mı, yoksa "handgeschept look" mu? Metinlerde "handgeschept papier" kullanıldı (mevcut `nl.ts` ve NOTES'taki fiziksel ürün tanımına göre). Look ise metinler "handgeschept look" olarak değişmeli.
2. ~~**Acetaat vs acryl**~~ → **cevaplandı: acetaat.** "acryl" hedeflenmiyor.
3. **İki dilli kart:** Bir kartta NL + TR metin birlikte basılabilir mi (SSS'de "kan ook" deniyor)? Değilse SSS cevabı düzeltilmeli.
4. **Vellum/kalkpapier:** Davetiyelerde de vellum omslag olacak mı? Olursa `trouwkaarten kalkpapier` güçlü bir hedef olur.
5. ~~**Landing route'lar**~~ → **cevaplandı: dördü de açıldı** (§4).

---

## 6. Uygulananlar (bu oturum)

- `src/i18n/nl.ts` → `seo`:
  - Tüm kategori title/description'ları niş terimlerle yeniden yazıldı (≤ 60 / ≤ 160 karakter).
  - H1: `Kına- & henna-avond uitnodigingen`, `Tafelkaartjes & naamkaartjes`.
  - Her kategoriye `introH` + `intro` (2–3 cümle) + `faqH` + 3 özel SSS; sets ve alle-modellen'e intro.
  - Ana sayfa: yeni title/description + sabit `homeH1`.
  - Ürün title şablonu: `{model} – {tekil kategori} {stil}` (`categorySingular`, `styleSuffix`).
- `src/i18n/nl.ts` → `searchKeywords`: `acryl`, `plexiglas`, `transparante`, `kalkpapier`, `vellum`, `naamkaartjes`, `plaatskaartje`, `menukaart`, `dagprogramma`, `henna-avond`, `hennafeest`, `kına gecesi`, `strik`, `strikje`, `satijnen`, `handgeschepte`, `rafelrand`, `tweetalig(e)`, `turkse`, `düğün/davetiye`, `huwelijksuitnodiging`, `trouwuitnodiging`, `waxzegel`, `foliedruk`… + `stopWords`.
- `src/i18n/tr.ts`: aynı yapı Türkçe (henüz kullanılmıyor, tip uyumu için).
- `src/lib/search.ts`: `queryWords()` vulwoorden'ı atlar.
- `src/lib/seo.ts`: `getCatalogContent`, `faqPageJsonLd` (yer tutucu filtresi), `catalogJsonLd` → FAQPage + `@id`/`isPartOf`, `homeJsonLd` → FAQPage, yeni ürün title'ı.
- `src/components/catalog/CatalogIntro.tsx` (yeni): ürün ızgarasının altında mevcut panel stiliyle (`bg-soft2`, 26px köşe) kısa açıklama.
- `src/components/home/Faq.tsx`: `items`/`title` prop'ları; tüm cevaplar HTML'de (`hidden`).
- `src/components/home/LowerSections.tsx`: kategori SSS'sini alır (önce kategoriye özel, sonra genel sorular).
- `src/app/page.tsx` + `HeroCarousel.tsx`: sabit `sr-only` H1, slayt başlığı H2 (görünüm aynı).
- 4 landing route (§4): `data/landings.ts`, `routes.ts`, `search.ts`, `seo.ts`, `CatalogRoute`/`CatalogView` (3 seviyeli breadcrumb), `CatalogIntro` ("Populair" link satırı), footer linki, landing OG renkleri; `nl.ts`/`tr.ts` → `seo.landings`.
- Testler: landing slug'ları ve ürün seçimi, stil pill → landing linkleri, landing breadcrumb/SSS/iç linkler, uzun kuyruk aramalar, ürün title'ları, FAQPage JSON-LD, intro/SSS benzersizliği ve yer tutucu kontrolü, title/description uzunlukları.

---

## 7. İçerik fikirleri (bilgilendirici niyet, ileride `/gids/...`)

Ticari sayfalara iç link taşıyacak kısa rehberler (sadece gerçek bilgiyle, uydurma istatistik yok):
- `Wat zet je op een trouwkaart?` (+ NL/TR örnek metinler) → `/trouwkaarten`
- `Tweetalige trouwkaart: voorbeeldteksten Nederlands–Turks` → `/turkse-trouwkaarten`
- `Wat is een kına-avond?` → `/kina-uitnodigingen`
- `Wanneer verstuur je trouwkaarten en save the dates?` (bestelplanner'a link) → `/save-the-date`
- `Geschept papier, lakzegel of goudfolie: welke stijl past bij jullie?` → stil landing'leri

---

## 8. Semrush ile doğrulama

Semrush → Keyword Overview / Keyword Magic Tool, **veritabanı: NL**. Aşağıdaki listeyi toplu yapıştırın, CSV'yi (Keyword, Volume, KD %, CPC, Intent, SERP Features) dışa aktarıp repo'ya `seo/semrush-nl.csv` olarak ekleyin; bu dosyadaki rekabet tahminleri gerçek değerlerle güncellenecek.

```
trouwkaarten
trouwkaarten bestellen
luxe trouwkaarten
huwelijksuitnodiging
uitnodiging bruiloft
trouwkaarten goudfolie
trouwkaarten geschept papier
trouwkaarten handgeschept papier
trouwkaart met lint
trouwkaart met strik
trouwkaart scheprand
trouwkaarten met lakzegel
trouwkaart lakzegel
transparante trouwkaarten
acryl trouwkaarten
trouwkaarten kalkpapier
verlovingskaarten
verlovingskaart bestellen
uitnodiging verloving
nişan uitnodiging
kina uitnodigingen
kına uitnodiging
henna avond uitnodiging
hennafeest uitnodiging
kina gecesi davetiye
turkse trouwkaarten
tweetalige trouwkaarten
trouwkaart turks en nederlands
düğün davetiyesi
save the date kaarten
save the date bruiloft
naamkaartjes bruiloft
tafelkaartjes bruiloft
plaatskaartjes bruiloft
menukaart bruiloft
dagprogramma bruiloft
uitnodiging verjaardag
uitnodiging 30 jaar
uitnodiging 40 jaar
uitnodiging eerste verjaardag
uitnodiging vrijgezellenfeest
wat zet je op een trouwkaart
wanneer trouwkaarten versturen
wat is een kina avond
```

Değerlendirme kuralı: KD < 30 ve ticari niyet → §2'ye; hacim çok düşükse (ör. < 20/ay) ayrı landing değil, mevcut sayfada metin/SSS olarak kalsın.
