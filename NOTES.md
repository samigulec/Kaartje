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
2. **Adım 3 (`PROMPTS.md`):** Gerçek Hollandaca kategori route'ları (`/trouwkaarten`, `/verlovingskaarten`, `/kina-uitnodigingen`, vb.), URL query filtre/sıralama (`?stijl=...&sort=...`), SEO metadata, `sitemap.xml`, `robots.txt`, JSON-LD.
3. **Adım 4 (`PROMPTS.md`):** `/[categorie]/[model]` canlı kart önizlemeli ürün sayfası (ön/arka/zarf sekmeleri, canlı metin düzenleme, NL/TR/EN hazır şablonlar, `PriceCalculator` entegrasyonu ve "Bijpassend in deze set" satırı).
