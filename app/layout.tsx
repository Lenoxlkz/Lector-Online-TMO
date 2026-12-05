import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'LectorOnlineTMO · Plugin Kino',
  description: 'Plugin de Kino para leer mangas, manhwas, manhuas y novelas de LectorOnlineTMO con pantallas para celular y TV, progreso de lectura y consola de pruebas.',
  openGraph: {
    title: 'LectorOnlineTMO · Plugin Kino',
    description: 'Plugin de Kino para leer mangas, manhwas, manhuas y novelas de LectorOnlineTMO con pantallas para celular y TV, progreso de lectura y consola de pruebas.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LectorOnlineTMO · Plugin Kino',
    description: 'Plugin de Kino para leer mangas, manhwas, manhuas y novelas de LectorOnlineTMO con pantallas para celular y TV, progreso de lectura y consola de pruebas.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
