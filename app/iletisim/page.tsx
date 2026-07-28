import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'İletişim',
  description: "modakulup.com ile iletişime geçin. Öneri, işbirliği veya geri bildirim için mesajınızı yollayın.",
  alternates: { canonical: 'https://modakulup.com/iletisim' },
};

export default function IletisimPage() {
  return (
    <main className="max-w-[800px] mx-auto px-6 py-12">
      <nav className="text-sm text-ink-mute mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black">Ana sayfa</Link>
        <span className="mx-2">/</span>
        <span className="text-black">İletişim</span>
      </nav>

      <div className="mb-10">
        <div className="text-xs uppercase tracking-wider text-coral-600 font-medium mb-2">
          İLETİŞİM
        </div>
        <h1 className="text-4xl md:text-5xl font-medium text-black tracking-tight mb-4">
          Bize Ulaşın
        </h1>
        <p className="text-lg text-ink-mute leading-relaxed max-w-xl">
          Sorularınız, önerileriniz, işbirliği talepleriniz veya geri bildirimleriniz için bizimle iletişime geçebilirsiniz.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="bg-cream border border-line rounded-xl p-6">
          <div className="text-3xl mb-3">📧</div>
          <h2 className="text-lg font-medium text-black mb-2">E-posta</h2>
          <a href="mailto:iletisim@modakulup.com" className="text-coral-600 hover:underline text-sm">
            iletisim@modakulup.com
          </a>
          <p className="text-xs text-ink-mute mt-3 leading-relaxed">
            E-postalarınıza 24-48 saat içinde geri dönüş yapmaya çalışıyoruz.
          </p>
        </div>

        <div className="bg-cream border border-line rounded-xl p-6">
          <div className="text-3xl mb-3">💬</div>
          <h2 className="text-lg font-medium text-black mb-2">Konu Alanları</h2>
          <ul className="text-sm text-ink-soft space-y-1 leading-relaxed">
            <li>· İçerik önerileri</li>
            <li>· Kombin talepleri</li>
            <li>· Marka değerlendirmeleri</li>
            <li>· İşbirliği talepleri</li>
            <li>· Sponsorluk</li>
            <li>· Hata düzeltme</li>
          </ul>
        </div>
      </div>

      <div className="bg-white border border-line rounded-xl p-6 mb-10">
        <h2 className="text-xl font-medium text-black mb-3">İşbirliği Talepleri İçin</h2>
        <p className="text-sm text-ink-soft leading-relaxed">
          Marka olarak modakulup.com üzerinde tanıtım, sponsorluk veya işbirliği talebi için lütfen e-posta yolla:
          {' '}<a href="mailto:iletisim@modakulup.com" className="text-coral-600 hover:underline font-medium">
            iletisim@modakulup.com
          </a>
          . E-postanızda şirket bilgilerinizi ve teklifinizin detaylarını belirtmenizi rica ederiz. Editoryal ekibimiz
          teklifi değerlendirdikten sonra sizinle iletişime geçecektir.
        </p>
      </div>

      <div className="text-sm text-ink-mute leading-relaxed">
        <p>
          <strong className="text-black">Not:</strong> modakulup.com bağımsız bir platformdur. Marka, alışveriş veya sipariş
          konularında bizim yerine ilgili markanın müşteri hizmetlerine başvurmanızı öneririz.
        </p>
      </div>
    </main>
  );
}
