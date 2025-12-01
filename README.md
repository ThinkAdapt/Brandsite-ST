# Stage Ready

Next.js, Storybook ve Tailwind CSS ile kurulmuş modern bir web geliştirme projesi.

## 🚀 Özellikler

- **Next.js 16** - React tabanlı full-stack framework
- **TypeScript** - Tip güvenliği için
- **Tailwind CSS** - Utility-first CSS framework
- **Storybook** - Component geliştirme ve dokümantasyon aracı
- **ESLint** - Kod kalitesi için

## 📦 Kurulum

Projeyi klonladıktan sonra bağımlılıkları yükleyin:

```bash
npm install
```

## 🛠️ Geliştirme

### Next.js Development Server

Geliştirme sunucusunu başlatmak için:

```bash
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

### Storybook

Component'leri görselleştirmek ve test etmek için Storybook'u başlatın:

```bash
npm run storybook
```

Storybook [http://localhost:6006](http://localhost:6006) adresinde açılacaktır.

### Storybook Build

Production için Storybook build'i oluşturmak için:

```bash
npm run build-storybook
```

## 📁 Proje Yapısı

```
stage-ready/
├── app/                 # Next.js app directory
│   ├── globals.css     # Global CSS ve Tailwind import
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Ana sayfa
├── components/         # React component'leri
│   ├── Button.tsx      # Button component
│   ├── Button.stories.ts
│   ├── Card.tsx        # Card component
│   └── Card.stories.ts
├── stories/            # Storybook örnek story'leri
├── .storybook/         # Storybook yapılandırması
│   ├── main.ts        # Storybook ana yapılandırması
│   └── preview.ts     # Storybook preview yapılandırması
└── public/            # Statik dosyalar
```

## 🎨 Component Geliştirme

Yeni bir component oluştururken:

1. `components/` klasörüne component dosyanızı ekleyin
2. Aynı klasöre `.stories.ts` dosyası ekleyin
3. Storybook otomatik olarak yeni story'leri algılayacaktır

Örnek component'ler:
- **Button** - Farklı varyant ve boyutlarda buton component'i
- **Card** - Esnek kart component'i

## 📚 Öğrenme Kaynakları

- [Next.js Dokümantasyonu](https://nextjs.org/docs)
- [Storybook Dokümantasyonu](https://storybook.js.org/docs)
- [Tailwind CSS Dokümantasyonu](https://tailwindcss.com/docs)

## 🚢 Deployment

### Vercel

En kolay deployment yöntemi [Vercel Platform](https://vercel.com/new) kullanmaktır.

### Storybook Deployment

Storybook'u statik bir site olarak deploy edebilirsiniz:

```bash
npm run build-storybook
```

Build edilen dosyalar `storybook-static/` klasöründe olacaktır.

## 📝 Lisans

Bu proje özel bir projedir.
