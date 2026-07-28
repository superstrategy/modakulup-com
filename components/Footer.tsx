import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-line mt-16">
      <div className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Marka */}
          <div>
            <Link href="/" className="flex items-baseline gap-0 mb-3">
              <span className="text-xl font-medium tracking-tightest text-black">moda</span>
              <span className="text-xl font-medium text-coral-500">.</span>
              <span className="text-xl font-medium text-black">kulüp</span>
            </Link>
            <p className="text-sm text-ink-mute leading-relaxed">
              Türkiye'nin moda kulübü. Kombin önerileri, marka rehberleri ve stil ilhamı.
            </p>
          </div>

          {/* Kurumsal */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-ink-dim font-medium mb-3">
              Kurumsal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/hakkimizda" className="text-ink-mute hover:text-black transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/editoryal-politika" className="text-ink-mute hover:text-black transition-colors">
                  Editoryal Politika
                </Link>
              </li>
              <li>
                <Link href="/gizlilik-politikasi" className="text-ink-mute hover:text-black transition-colors">
                  Gizlilik Politikası
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="text-ink-mute hover:text-black transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-ink-dim font-medium mb-3">
              İletişim
            </h3>
            <ul className="space-y-2 text-sm text-ink-mute">
              <li>
                <a href="mailto:iletisim@modakulup.com" className="hover:text-black transition-colors">
                  iletisim@modakulup.com
                </a>
              </li>
              <li className="text-xs text-ink-dim mt-4">
                Bize her konuda ulaşabilirsiniz.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-ink-dim">
          <div>
            © {new Date().getFullYear()} modakulup.com — Türkiye'nin moda kulübü
          </div>
          <div>
            Bağımsız moda platformu
          </div>
        </div>
      </div>
    </footer>
  );
}
