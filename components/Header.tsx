'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-0 group shrink-0">
          <span className="text-2xl font-medium tracking-tightest text-black">moda</span>
          <span className="text-2xl font-medium text-coral-500">.</span>
          <span className="text-2xl font-medium text-black">kulüp</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link
            href="/"
            className={`px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive('/') && pathname === '/'
                ? 'font-medium text-black'
                : 'text-ink-mute hover:bg-cream hover:text-black'
            }`}
          >
            Ana sayfa
          </Link>
          <Link
            href="/hakkimizda"
            className={`px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive('/hakkimizda')
                ? 'font-medium text-black bg-cream'
                : 'text-ink-mute hover:bg-cream hover:text-black'
            }`}
          >
            Hakkımızda
          </Link>
          <Link
            href="/iletisim"
            className={`px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive('/iletisim')
                ? 'font-medium text-black bg-cream'
                : 'text-ink-mute hover:bg-cream hover:text-black'
            }`}
          >
            İletişim
          </Link>
        </nav>

        <div className="text-xs uppercase tracking-wider text-coral-600 font-medium">
          YAKINDA
        </div>
      </div>
    </header>
  );
}
