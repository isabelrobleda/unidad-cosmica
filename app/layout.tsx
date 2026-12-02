import type { Metadata, Viewport } from 'next';
import { ServiceWorker } from '@/components/Pwa';
import './globals.css';

export const metadata: Metadata = {
  title: 'Unidad Cósmica',
  description: 'No estás separado de la creación, eres uno con el cosmos.',
  applicationName: 'Unidad Cósmica',
  appleWebApp: {
    capable: true,
    title: 'Unidad Cósmica',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    apple: '/icons/apple-touch-icon.png',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#13121f',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen font-sans antialiased">
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
