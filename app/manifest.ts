import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Unidad Cósmica',
    short_name: 'Unidad Cósmica',
    description: 'Escuela Unidad Cósmica: clases, formaciones, retiros, meditaciones y comunidad.',
    lang: 'es',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#13121f',
    theme_color: '#13121f',
    categories: ['education', 'health', 'lifestyle'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Escuela', url: '/escuela' },
      { name: 'Videos', url: '/videos' },
      { name: 'Comunidad', url: '/comunidad' },
    ],
  };
}
