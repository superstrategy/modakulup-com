import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description: "modakulup.com gizlilik politikası: kişisel verilerinizin korunması, çerezler ve KVKK bilgileri.",
  alternates: { canonical: 'https://modakulup.com/gizlilik-politikasi' },
};

export default function GizlilikPage() {
  return (
    <main className="max-w-[800px] mx-auto px-6 py-12">
      <nav className="text-sm text-ink-mute mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black">Ana sayfa</Link>
        <span className="mx-2">/</span>
        <span className="text-black">Gizlilik Politikası</span>
      </nav>

      <div className="mb-10">
        <div className="text-xs uppercase tracking-wider text-coral-600 font-medium mb-2">
          YASAL
        </div>
        <h1 className="text-4xl md:text-5xl font-medium text-black tracking-tight mb-4">
          Gizlilik Politikası
        </h1>
        <p className="text-sm text-ink-mute">
          Son güncelleme: 28 Temmuz 2026
        </p>
      </div>

      <div className="space-y-6 text-ink-soft leading-relaxed prose-justify text-lg">
        <p>
          modakulup.com olarak kullanıcılarımızın gizliliğine büyük önem veriyoruz. Bu politika, sitemizi
          kullanırken hangi verilerin toplandığı ve nasıl kullanıldığı hakkında bilgi verir.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Toplanan Bilgiler</h2>
        <p>
          Sitemizi ziyaret ettiğinizde otomatik olarak toplanan bilgiler:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>IP adresiniz (anonimleştirilmiş şekilde)</li>
          <li>Tarayıcı türü ve sürümü</li>
          <li>İşletim sistemi</li>
          <li>Ziyaret edilen sayfalar ve süreleri</li>
          <li>Yönlendiren site (referrer)</li>
        </ul>
        <p>
          İletişim formu kullandığınızda ayrıca adınız ve e-posta adresiniz saklanır — bu bilgiler yalnızca
          size geri dönüş yapmak için kullanılır.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Çerezler (Cookies)</h2>
        <p>
          Sitemiz kullanıcı deneyimini iyileştirmek amacıyla çerezler kullanır. Kullanılan çerez türleri:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Zorunlu çerezler:</strong> Site fonksiyonelliği için gerekli</li>
          <li><strong>Analitik çerezler:</strong> Google Analytics — ziyaret istatistikleri</li>
          <li><strong>Reklam çerezleri:</strong> Google AdSense — kişiselleştirilmiş reklamlar</li>
        </ul>
        <p>
          Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz, ancak bu bazı site özelliklerini
          etkileyebilir.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Üçüncü Taraf Servisler</h2>
        <p>
          Sitemiz aşağıdaki üçüncü taraf servisleri kullanabilir:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Google Analytics:</strong> Ziyaret analitiği</li>
          <li><strong>Google AdSense:</strong> Reklam yayınlama</li>
          <li><strong>Google Fonts:</strong> Web fontları</li>
          <li><strong>Affiliate program partnerleri:</strong> Ürün önerilerinde link takip</li>
        </ul>
        <p>
          Bu servisler kendi gizlilik politikalarına sahiptir ve kullanıcıların bunları incelemelerini öneririz.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">KVKK Kapsamında Haklarınız</h2>
        <p>
          6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında sahip olduğunuz haklar:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
          <li>İşlenen kişisel verilerinize erişme</li>
          <li>Verilerin düzeltilmesini, silinmesini veya yok edilmesini talep etme</li>
          <li>Verilerin işlenmesine itiraz etme</li>
        </ul>
        <p>
          Bu haklarınızı kullanmak için{' '}
          <Link href="/iletisim" className="text-coral-600 hover:underline">iletişim sayfamızdan</Link>
          {' '}bize başvurabilirsiniz.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Veri Güvenliği</h2>
        <p>
          Kişisel verilerinizin güvenliği için gerekli teknik ve idari tedbirleri alıyoruz. Verileriniz
          SSL şifreleme ile korunur ve yetkisiz erişime karşı önlem alınır. Ancak internet üzerindeki hiçbir
          veri iletiminin %100 güvenli olmadığını belirtmek isteriz.
        </p>

        <h2 className="text-2xl font-medium text-black tracking-tight mt-10">Değişiklikler</h2>
        <p>
          Bu politika zaman zaman güncellenebilir. Önemli değişikliklerde bu sayfada bildirim yayınlanacaktır.
          Sitemizi kullanmaya devam ederek güncellenmiş politikayı kabul etmiş sayılırsınız.
        </p>
      </div>
    </main>
  );
}
