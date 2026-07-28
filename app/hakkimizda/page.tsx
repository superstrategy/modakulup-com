import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Hakkımızda — Türkiye\'nin Moda Kulübü',
  description: "modakulup.com hakkında bilgi: misyonumuz, editoryal yaklaşımımız ve moda dünyasına bakışımız.",
  alternates: { canonical: 'https://modakulup.com/hakkimizda' },
};

export default function HakkimizdaPage() {
  return (
    <main className="max-w-[800px] mx-auto px-6 py-12">
      <nav className="text-sm text-ink-mute mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black">Ana sayfa</Link>
        <span className="mx-2">/</span>
        <span className="text-black">Hakkımızda</span>
      </nav>

      <div className="mb-10">
        <div className="text-xs uppercase tracking-wider text-coral-600 font-medium mb-2">
          KURUMSAL
        </div>
        <h1 className="text-4xl md:text-5xl font-medium text-black tracking-tight mb-4">
          Hakkımızda
        </h1>
      </div>

      <div className="space-y-6 text-ink-soft leading-relaxed prose-justify text-lg">
        <p>
          <strong>modakulup.com</strong>, Türkiye'de moda takipçileri için hazırlanmış bağımsız bir platform olarak yayın hayatına başlamıştır.
          Amacımız, her yaş ve stildeki insanın kolayca uygulayabileceği kombin önerileri, marka rehberleri ve
          trend haberleri sunarak günlük stil arayışlarında yanınızda olmaktır.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Misyonumuz</h2>
        <p>
          Türkiye'nin moda topluluğunu bir araya getirmek. Uygun fiyatlı stil önerilerinden lüks markalara,
          günlük kombinlerden özel etkinlik kıyafetlerine kadar geniş bir yelpazede içerik üreterek
          okuyucularımızın gardırop kararlarını kolaylaştırmak.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Bağımsız Yayın</h2>
        <p>
          modakulup.com hiçbir moda markası, üretici veya perakendeci ile ticari ortaklık ilişkisi içinde değildir.
          Tüm marka değerlendirmeleri, kombin önerileri ve rehber içerikleri editoryal ekibimizin bağımsız
          gözlemleri sonucunda hazırlanır. Bazı ürün linkleri affiliate program üyelikleri kapsamındadır;
          bu bağlantılardan gelen küçük komisyonlar sitenin sürdürülebilirliğine katkı sağlar ancak editoryal
          bağımsızlığımızı etkilemez.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">İçerik Yaklaşımımız</h2>
        <p>
          Moda sadece kıyafet değildir; ifade, öz güven ve stil yaratma sürecidir. İçeriklerimizde dört ilkeye
          bağlıyız: <strong>kapsayıcılık</strong> (her vücut tipi ve bütçe için öneriler), <strong>güncellik</strong>
          (mevsimlik ve trend odaklı içerikler), <strong>pratiklik</strong> (uygulanabilir tavsiyeler) ve
          <strong> bağımsızlık</strong> (tarafsız değerlendirmeler).
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Kapsamımız</h2>
        <p>
          Kadın modası, erkek modası, çocuk giyimi, aksesuar, ayakkabı ve stil ipuçları içeriklerimizin ana
          kategorilerini oluşturur. Türkiye'deki popüler markalardan (Trendyol, LC Waikiki, Koton, Modanisa,
          Boyner ve diğerleri) uluslararası markalara kadar geniş bir yelpazeyi kapsıyoruz. Ayrıca fashion week,
          sokak modası, ünlü stilleri ve trend analizleri gibi konularda düzenli içerik üretiyoruz.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">İletişim</h2>
        <p>
          Her türlü öneri, işbirliği talebi veya geri bildirim için{' '}
          <Link href="/iletisim" className="text-coral-600 hover:underline">iletişim sayfamızdan</Link>
          {' '}bize ulaşabilirsiniz. Okuyucularımızdan gelen her mesaj bizim için değerlidir.
        </p>
      </div>
    </main>
  );
}
