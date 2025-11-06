import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/context/auth-context';
import AnimatedBackground from '@/components/ui/animated-background';

export const metadata: Metadata = {
  title: 'CandleMaster Pro | Advanced Trading Analysis',
  description: 'Candlestick pattern analysis, strategy backtesting, and real-time trading signals to optimize your investments. Powered by AI.',
  keywords: ['trading', 'candlestick', 'technical analysis', 'crypto', 'forex', 'investments', 'AI'],
  authors: [{ name: 'RoxDev' }],
  openGraph: {
    title: 'CandleMaster Pro | Advanced Trading Analysis',
    description: 'Elevate your trading with candlestick pattern analysis, backtesting, and real-time trading signals.',
    url: 'https://candlemaster.pro', // Change this to your actual domain
    siteName: 'CandleMaster Pro',
    images: [
      {
        url: 'https://picsum.photos/seed/og-image/1200/630', // It's recommended to change this to your own image
        width: 1200,
        height: 630,
        alt: 'CandleMaster Pro Dashboard',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CandleMaster Pro | Advanced Trading Analysis',
    description: 'Candlestick pattern analysis, backtesting, and real-time trading signals.',
    images: ['https://picsum.photos/seed/og-image/1200/630'], // It's recommended to change this to your own image
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <AnimatedBackground />
          <div className="relative z-10">
            {children}
          </div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
