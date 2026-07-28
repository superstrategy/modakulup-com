# modakulup.com — Kurulum Rehberi

## Bu Pakette Ne Var?

Minimal ama çalışan bir MVP:
- ✅ Next.js 15 + TypeScript + Tailwind
- ✅ Güvenlik headers (HSTS, CSP, X-Frame-Options vb.)
- ✅ AI-friendly (robots.ts + llms.txt)
- ✅ SEO metadata (title, description, Open Graph)
- ✅ Structured data (WebSite + Organization schema)
- ✅ "Yakında" ana sayfası (moda temasında)
- ✅ Sitemap.xml generator

## Kurulum Adımları

### 1. Zip'i çıkar

Windows Explorer'da:
- `modakulup-mvp.zip`'e sağ tık → **Tümünü Ayıkla**
- Ayıklanacak yer: `C:\Projects\modakulup-com\`
- **"Dosyayı değiştir"** derse → **Evet**

Ya da terminal ile:
```
cd C:\Projects\modakulup-com
# Zip dosyasını buraya kopyaladıktan sonra:
tar -xf modakulup-mvp.zip
```

### 2. Bağımlılıkları yükle

Terminal'de:
```
cd C:\Projects\modakulup-com
npm install
```

Bu ~2-3 dakika sürer. node_modules klasörü oluşur.

### 3. Yerelde test et

```
npm run dev
```

Chrome'da aç: `http://localhost:3000` — "Yakında" sayfasını görmelisin.

**Ctrl + C** ile durdur.

### 4. Git commit + push

```
git add .
git commit -m "Initial modakulup-com MVP setup"
git push
```

### 5. Railway'i kontrol et

Railway otomatik olarak yeni push'u algılayıp deploy başlatacak. **90-150 saniye** sonra:

- Railway Dashboard'da **determined-recreation** projesine git
- **modakulup-com** servisinde **"Deployment successful"** yazmalı
- Verilen `.up.railway.app` URL'i ile önce test et

### 6. Domain bağla

Site çalıştıktan sonra:
- Railway → **Settings** → **Domains** → **Custom Domain**
- `modakulup.com` yaz
- Railway sana bir CNAME veya A record verir
- Domain sağlayıcının DNS ayarlarına ekle
- 5-30 dakika sonra `modakulup.com` üzerinden erişim başlar

## Yapı

```
modakulup-com/
├── app/
│   ├── globals.css       # Tailwind base
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # Ana sayfa
│   ├── robots.ts         # AI botlara açık
│   └── sitemap.ts        # Sitemap generator
├── public/
│   └── llms.txt          # AI özet
├── next.config.js        # Güvenlik + performance
├── package.json          # Bağımlılıklar
├── tailwind.config.ts    # Tema (coral/pink accent)
├── postcss.config.js
├── tsconfig.json         # TypeScript config
└── next-env.d.ts
```

## Sonraki Adımlar (İçerik)

MVP çalıştıktan sonra:

1. **Header + Footer** komponenti (televizyon.com.tr'den kopya)
2. **Otorite sayfaları** (Hakkımızda, Gizlilik, İletişim)
3. **Marka listesi + marka detay** sayfaları
4. **İlk kombin galerileri**
5. **Rehber makaleler**
6. **Contact form** (Supabase entegrasyonu)
7. **Google Analytics + Search Console** kurulumu
8. **AdSense başvuru** (yeterli içerik olduğunda)

## televizyon.com.tr'den Öğrendiklerimiz — Uyulacak Kurallar

⚠️ **Windows'ta dosya adlandırma:**
- Zip'ten çıkan dosyaları `page.tsx` olarak yeniden ADLANDIR (varsa)
- Klasör yapısını **birebir** koru

⚠️ **Supabase join query:**
- Her zaman `Array.isArray(x) ? x[0] : x` normalizasyonu ekle

⚠️ **Build hataları:**
- Her push sonrası 90-150 sn bekle
- Failed olursa Railway loglarına bak
