import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CAMI · Probá la receta antes de prepararla',
  description: 'Estima el sabor de un trago o un plato y avisa qué ingredientes chocan.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es-AR"><body>{children}</body></html>;
}
