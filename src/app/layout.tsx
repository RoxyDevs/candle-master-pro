import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/context/auth-context';

export const metadata: Metadata = {
  title: 'CandleMaster Pro | Análisis de Trading Avanzado',
  description: 'Análisis de patrones de velas, backtesting de estrategias y señales de trading en tiempo real para optimizar tus inversiones. Potenciado por IA.',
  keywords: ['trading', 'candlestick', 'análisis técnico', 'criptomonedas', 'forex', 'inversiones', 'IA'],
  authors: [{ name: 'CandleMaster Pro' }],
  openGraph: {
    title: 'CandleMaster Pro | Análisis de Trading Avanzado',
    description: 'Eleva tu trading con análisis de patrones de velas, backtesting y señales de trading en tiempo real.',
    url: 'https://candlemaster.pro', // Cambia esto a tu dominio real
    siteName: 'CandleMaster Pro',
    images: [
      {
        url: 'https://picsum.photos/seed/og-image/1200/630', // Recomiendo cambiar esta imagen por una propia
        width: 1200,
        height: 630,
        alt: 'Dashboard de CandleMaster Pro',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CandleMaster Pro | Análisis de Trading Avanzado',
    description: 'Análisis de patrones de velas, backtesting y señales de trading en tiempo real.',
    images: ['https://picsum.photos/seed/og-image/1200/630'], // Recomiendo cambiar esta imagen por una propia
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
