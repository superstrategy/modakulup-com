import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const siteUrl = 'https://modakulup.com';
const siteName = 'modakulup.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'modakulup.com — Türkiye\'nin Moda Kulübü',
    template: '%s | modakulup.com',
  },
  description:
    "Türkiye'nin moda topluluğu. Kombin önerileri, marka rehberleri, trend haberleri ve stil ilhamı. Her gün yeni bir moda ipucu modakulup.com'da.",
  keywords: [
    'moda',
    'kombin önerisi',
    'moda blog',
    'trend haberleri',
    'stil rehberi',
    'kadın moda',
    'erkek moda',
    'moda kulüp',
    'Türk moda',
  ],
  authors: [{ name: 'modakulup.com' }],
  creator: 'modakulup.com',
  publisher: 'modakulup.com',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: siteUrl,
    siteName,
    title: 'modakulup.com — Türkiye\'nin Moda Kulübü',
    description: 'Kombin, trend, ilham. Her gün yeni bir moda ipucu.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'modakulup.com',
    description: 'Türkiye\'nin moda kulübü',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: { 'tr-TR': siteUrl },
  },
  category: 'fashion',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <meta name="theme-color" content="#FF3D6B" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: siteName,
              url: siteUrl,
              description: "Türkiye'nin moda topluluğu ve stil rehberi platformu.",
              inLanguage: 'tr-TR',
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: siteName,
              url: siteUrl,
              description: 'Türkiye\'nin moda kulübü — kombin, trend, ilham.',
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
