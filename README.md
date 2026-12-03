# Fikirtepe Evleri — Kiralık İlanlar

fikirtepeevleri.com kiralık ilan sisteminin anasayfası (Next.js, App Router, TypeScript).

## Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda http://localhost:3000 adresini aç.

## Yapı

- `app/page.tsx`: anasayfa (header, başlık bandı, sol filtre, sağda ilan ızgarası)
- `app/globals.css`: tüm stiller (renkler en üstteki `:root` değişkenlerinde)
- `components/`: Header, PageTitle, FilterSidebar, ListingsArea, ListingCard, Icon
- `data/listings.ts`: örnek ilanlar (ileride veritabanından gelecek)
- `public/icons/`: ChatGPT'ye çizdirilen ikon seti. Her ikon siyah/şeffaf PNG maskedir, rengi CSS `color` ile verilir.
- `public/listings/`: ilan fotoğrafları (şimdilik yer tutucu, gerçek fotoğraflarla değiştirilecek)
- `public/brand/logo-mark.png`: geçici logo, gerçek logo ile değiştirilecek
