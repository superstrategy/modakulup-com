export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-cream">
      <div className="max-w-2xl text-center">
        {/* Logo */}
        <div className="flex items-baseline justify-center gap-0 mb-8">
          <span className="text-4xl md:text-5xl font-medium tracking-tightest text-black">
            moda
          </span>
          <span className="text-4xl md:text-5xl font-medium text-coral-500">
            .
          </span>
          <span className="text-4xl md:text-5xl font-medium text-black">
            kulüp
          </span>
        </div>

        <div className="text-xs uppercase tracking-wider text-coral-600 font-medium mb-3">
          YAKINDA
        </div>

        <h1 className="text-3xl md:text-4xl font-medium text-black tracking-tight mb-4">
          Türkiye'nin Moda Kulübü
        </h1>

        <p className="text-lg text-ink-mute leading-relaxed mb-10 prose-justify">
          Kombin önerileri, marka rehberleri, trend haberleri ve stil ilhamı için
          yakında burada olacağız. Her gün yeni bir moda ipucu ile buluşmak için bizi takip edin.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-lg mx-auto">
          <div className="bg-white border border-line rounded-xl p-5">
            <div className="text-2xl mb-2">👗</div>
            <div className="text-sm font-medium text-black">Kombinler</div>
            <div className="text-xs text-ink-mute mt-1">Günlük stil önerileri</div>
          </div>
          <div className="bg-white border border-line rounded-xl p-5">
            <div className="text-2xl mb-2">🏷️</div>
            <div className="text-sm font-medium text-black">Markalar</div>
            <div className="text-xs text-ink-mute mt-1">Popüler marka rehberleri</div>
          </div>
          <div className="bg-white border border-line rounded-xl p-5">
            <div className="text-2xl mb-2">✨</div>
            <div className="text-sm font-medium text-black">Trendler</div>
            <div className="text-xs text-ink-mute mt-1">Sezon trend haberleri</div>
          </div>
        </div>

        <div className="text-xs text-ink-mute">
          Türkiye'nin moda topluluğu · Yakında
        </div>
      </div>
    </main>
  );
}
