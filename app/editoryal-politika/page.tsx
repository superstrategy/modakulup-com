import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Editoryal Politika',
  description: "modakulup.com'un içerik üretim prensipleri, editoryal bağımsızlık ilkelerimiz ve marka değerlendirme kriterlerimiz.",
  alternates: { canonical: 'https://modakulup.com/editoryal-politika' },
};

export default function EditoryalPolitikaPage() {
  return (
    <main className="max-w-[800px] mx-auto px-6 py-12">
      <nav className="text-sm text-ink-mute mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black">Ana sayfa</Link>
        <span className="mx-2">/</span>
        <span className="text-black">Editoryal Politika</span>
      </nav>

      <div className="mb-10">
        <div className="text-xs uppercase tracking-wider text-coral-600 font-medium mb-2">
          KURUMSAL
        </div>
        <h1 className="text-4xl md:text-5xl font-medium text-black tracking-tight mb-4">
          Editoryal Politika
        </h1>
      </div>

      <div className="space-y-6 text-ink-soft leading-relaxed prose-justify text-lg">
        <p>
          modakulup.com olarak, içerik üretiminde güvenilirlik, tarafsızlık ve şeffaflığı temel ilkelerimiz kabul
          ediyoruz. Bu politika, editoryal süreçlerimizi ve içerik standartlarımızı açıklamaktadır.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Bağımsızlık</h2>
        <p>
          Editoryal içeriklerimiz hiçbir marka, üretici veya perakendeci tarafından yönlendirilmemektedir. Tüm
          değerlendirmeler, kombin önerileri ve rehber içerikler editoryal ekibimizin bağımsız gözlemlerine
          dayanır. Sponsorlu içerik ve affiliate linkler, açıkça belirtilir.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">İçerik Doğruluğu</h2>
        <p>
          Sitedeki tüm bilgiler mümkün olduğunca güncel kaynaklardan derlenir. Marka fiyatları, koleksiyon
          bilgileri ve trend haberleri gibi zamana bağlı içerikler düzenli olarak kontrol edilir. Bir hata
          fark ettiğinizde bize bildirmenizden memnuniyet duyarız — mümkün olan en kısa sürede düzeltilir.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Kaynak Belirtme</h2>
        <p>
          İçeriklerimizde kullanılan görsel materyallerin kaynağı belirtilir. Marka ürün görselleri, marka
          resmi kaynaklarından veya affiliate program medya kütüphanelerinden alınır. Kullanıcı katkısı görseller
          için önceden izin alınır.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Marka Değerlendirmeleri</h2>
        <p>
          Marka rehberlerimizde uyguladığımız değerlendirme kriterleri: fiyat/kalite oranı, ürün çeşitliliği,
          kullanıcı deneyimi, kargo/iade politikaları ve müşteri memnuniyeti. Değerlendirmelerde ekibimizin
          gözlemleri, kullanıcı yorumları ve halka açık bilgiler dikkate alınır.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Sponsorlu İçerik</h2>
        <p>
          Sponsorlu içeriklerimiz açıkça "Sponsorlu" veya "Reklam" etiketiyle işaretlenir. Sponsorlu içerikler
          bile editoryal standartlarımıza uygun olarak hazırlanır — hiçbir marka için gerçek olmayan pozitif
          değerlendirme yapmayız.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Affiliate Linkler</h2>
        <p>
          İçeriklerimizdeki bazı ürün ve marka linkleri affiliate program üyelikleri kapsamındadır. Bu
          bağlantılardan yapılan alışverişlerden küçük komisyonlar alabiliriz. Ancak bu durum ürün önerilerimizi
          etkilemez — sadece gerçekten değerli olduğuna inandığımız ürünleri öneririz.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Geri Bildirim ve Düzeltme</h2>
        <p>
          Okuyucularımızdan gelen geri bildirimler değerlidir. İçeriklerimizde bir hata veya eksiklik fark
          ederseniz{' '}
          <Link href="/iletisim" className="text-coral-600 hover:underline">iletişim sayfamızdan</Link>
          {' '}bildirebilirsiniz. Doğrulanmış hatalar 24-72 saat içinde düzeltilir.
        </p>
      </div>
    </main>
  );
}
