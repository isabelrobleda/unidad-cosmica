import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Unidad Cósmica',
  description: 'No estás separado de la creación, eres uno con el cosmos.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
