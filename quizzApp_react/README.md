# QuizApp React

Bu proje, React ve TypeScript kullanılarak geliştirilmiş modern bir quiz uygulamasıdır. Kullanıcıların sorular oluşturmasına ve quizlere katılmasına olanak sağlar.

## Özellikler

- **Soru Oluşturma**: Kullanıcılar yeni sorular oluşturabilir ve seçenekler ekleyebilir
- **Quiz Katılımı**: Hazırlanan soruları cevaplayarak quizlere katılabilirsiniz
- **Modern UI**: TailwindCSS ile responsive ve şık tasarım
- **State Yönetimi**: Redux Toolkit ile etkili state yönetimi
- **TypeScript**: Tip güvenliği ve geliştirme deneyimi

## Teknolojiler

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **State Management**: Redux Toolkit
- **Routing**: React Router
- **HTTP Client**: Axios
- **Linting**: ESLint

## Kurulum ve Çalıştırma

### Gereksinimler

- Node.js (v16 veya üzeri)
- npm veya yarn

### Adımlar

1. **Projeyi klonlayın veya indirin**
   ```bash
   git clone <repository-url>
   cd quizzApp_react
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

3. **Geliştirme sunucusunu başlatın**
   ```bash
   npm run dev
   ```

4. **Tarayıcınızda açın**
   - http://localhost:5173

## Kullanım

### Soru Oluşturma
- `/create` sayfasına gidin
- Soru metnini girin
- Seçenekleri ekleyin ve doğru cevabı işaretleyin
- Soruyu kaydedin

### Quiz Katılımı
- Ana sayfada (`/`) mevcut soruları görün
- Soruları cevaplayın

## Komutlar

- `npm run dev` - Geliştirme sunucusunu başlatır
- `npm run build` - Üretim için build alır
- `npm run lint` - Kod linting çalıştırır
- `npm run preview` - Build edilmiş uygulamayı önizler

## Proje Yapısı

```
src/
├── components/
│   ├── CreateQuestion.tsx    # Soru oluşturma bileşeni
│   └── Question.tsx          # Soru görüntüleme bileşeni
├── store/
│   ├── questionSlice.ts      # Redux slice
│   └── store.ts              # Store konfigürasyonu
├── types/
│   └── main.ts               # TypeScript tipleri
├── App.tsx                   # Ana uygulama bileşeni
└── main.tsx                  # Uygulama giriş noktası
```

## Geliştirme

Bu proje Vite ile geliştirilmiştir ve Hot Module Replacement (HMR) desteği vardır. Kod değişiklikleri otomatik olarak tarayıcıda yansıtılır.

ESLint kuralları aktif durumda. Kod kalitesini korumak için linter hatalarını düzeltin.

## Backend Entegrasyonu

Bu uygulama Axios kullanarak bir backend API'si ile iletişim kurar. Backend endpoint'lerini `src/store/questionSlice.ts` dosyasında konfigüre edebilirsiniz.
