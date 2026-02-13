import type { Metadata, Viewport } from 'next';
import { Noto_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/Footer';
import { CookieManager } from '@/components/CookesManager';
import { GoogleAnalytics } from '@next/third-parties/google';
import { ThemeProvider } from '@/components/ThemeProvider';

const notoSans = Noto_Sans({ variable: '--font-sans' });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // Mudei de 1 para 5 (melhor acessibilidade)
  userScalable: true, // Mudei para true (WCAG compliance)
};

export const metadata: Metadata = {
  metadataBase: new URL('https://usetransparent.com.br'),

  title: {
    default: 'Transparent - Gestão Transparente de Projetos',
    template: '%s | Transparent',
  },

  description:
    'Plataforma de gestão de projetos para construção civil e mecânica com orçamentos claros, aprovações digitais e acompanhamento em tempo real.',

  keywords: [
    'gestão de projetos',
    'construção civil',
    'orçamento transparente',
    'aprovação digital',
    'cronograma de obras',
    'gestão de obras',
    'prestadores de serviço',
    'oficina mecânica',
  ],

  authors: [{ name: 'GRCLabs', url: 'https://grclabs.com' }],
  creator: 'GRCLabs',
  publisher: 'Transparent',

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://usetransparent.com.br',
    title: 'Transparent - Gestão Transparente de Projetos',
    description: 'Elimine conflitos com orçamentos claros e aprovações digitais',
    siteName: 'Transparent',
    images: [
      {
        url: '/og-image.png', // 1200x630px
        width: 1200,
        height: 630,
        alt: 'Dashboard do Transparent mostrando orçamentos e projetos',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Transparent - Gestão Transparente de Projetos',
    description: 'Orçamentos claros, aprovações digitais e confiança total',
    images: ['/twitter-image.png'], // 1200x600px
    creator: '@transparent_app',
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

  // Verification
  verification: {
    google: process.env.GA_MEASUREMENT_ID,
    // yandex: 'codigo-yandex',
    // bing: 'codigo-bing',
  },

  alternates: {
    canonical: 'https://usetransparent.com.br',
    languages: {
      'pt-BR': 'https://usetransparent.com.br',
    },
  },
  category: 'technology',
};

const GA_ID = process.env.GA_MEASUREMENT_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='pt-BR' className={notoSans.variable}>
      <body className={`antialiased`}>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />
          <CookieManager />
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId={GA_ID!} />
    </html>
  );
}
