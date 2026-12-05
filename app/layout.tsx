import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'LectorTMO · Plugin Kino',
  description: 'Plugin de Kino para leer mangas, manhwas y manhuas de LectorTMO con middleware de producción, pantallas adaptadas para celular y TV, progreso de lectura y consola de pruebas.',
  openGraph: {
    title: 'LectorTMO · Plugin Kino',
    description: 'Plugin de Kino para leer mangas, manhwas y manhuas de LectorTMO con middleware de producción, pantallas adaptadas para celular y TV, progreso de lectura y consola de pruebas.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LectorTMO · Plugin Kino',
    description: 'Plugin de Kino para leer mangas, manhwas y manhuas de LectorTMO con middleware de producción, pantallas adaptadas para celular y TV, progreso de lectura y consola de pruebas.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
