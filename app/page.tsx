import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="max-w-[1200px] mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="text-xs uppercase tracking-wider text-coral-600 font-medium mb-3">
          YAKINDA
        </div>

        <h1 className="text-4xl md:text-5xl font-medium text-black tracking-tight mb-4">
          Türkiye'nin Moda Kulübü
        </h1>

        <p className="text-lg text-ink-mute leading-relaxed mb-8 prose-justify">
          Kombin önerileri, marka rehberleri, trend haberleri ve stil ilhamı için yakında burada olacağız.
          Her gün yeni bir moda ipucu ile buluşmak için bizi takip edin.
        </p>

        <div className="text-sm text-ink-mute">
          Site kısa süre içinde tam içeriğiyle yayın hayatına başlayacaktır.
        </div>
      </div>

      {/* Kategoriler önizleme */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
        <div className="bg-white border border-line rounded-xl p-6 text-center">
          <div className="text-4xl mb-3">👗</div>
          <h2 className="text-lg font-medium text-black mb-2">Kombinler</h2>
          <p className="text-sm text-ink-mute leading-relaxed">
            Günlük, ofis, spor ve etkinlik kombinleri. Her stil için pratik öneriler.
          </p>
        </div>
        <div className="bg-white border border-line rounded-xl p-6 text-center">
          <div className="text-4xl mb-3">🏷️</div>
          <h2 className="text-lg font-medium text-black mb-2">Markalar</h2>
          <p className="text-sm text-ink-mute leading-relaxed">
            Trendyol, LC Waikiki, Koton, Modanisa ve daha fazlası. Marka rehberleri.
          </p>
        </div>
        <div className="bg-white border border-line rounded-xl p-6 text-center">
          <div className="text-4xl mb-3">✨</div>
          <h2 className="text-lg font-medium text-black mb-2">Trendler</h2>
          <p className="text-sm text-ink-mute leading-relaxed">
            Sezon trendleri, moda haftası özetleri, sokak modası ve stil ilhamı.
          </p>
        </div>
      </div>

      {/* Kurumsal linkler */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-xl font-medium text-black mb-4">Bize ulaşın</h2>
        <p className="text-sm text-ink-mute mb-6 leading-relaxed">
          Marka olarak işbirliği, öneri veya geri bildirim için bizimle iletişime geçebilirsiniz.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/hakkimizda"
            className="px-5 py-2.5 bg-white hover:bg-cream border border-line rounded-lg text-sm font-medium text-black transition-colors"
          >
            Hakkımızda
          </Link>
          <Link
            href="/iletisim"
            className="px-5 py-2.5 bg-coral-500 hover:bg-coral-600 text-white rounded-lg text-sm font-medium transition-colors"
          >
            İletişim
          </Link>
        </div>
      </div>
    </main>
  );
}
